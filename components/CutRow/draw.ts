import type { Cloth } from "./cloth";

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export type DrawOptions = {
  /** Largura do canvas em px CSS. */
  w: number;
  /** Altura total do canvas em px CSS. */
  canvasH: number;
  /** Deslocamento y da folha dentro do canvas (px). */
  offsetY: number;
  /** Cor da frente do papel [r,g,b] (igual ao fundo do site). */
  front?: [number, number, number];
  /** Cor do verso do papel [r,g,b]. */
  back?: [number, number, number];
  alpha?: number;
  /** Distância da câmera (perspectiva). */
  camera?: number;
  /** Passes de relaxamento ao desenhar (0 = posições brutas). Cada partícula solta anda parte do caminho até a média dos vizinhos. */
  relax?: number;
};

const L = [-0.3, -0.5, 0.81];
let grain: CanvasImageSource | null = null;
let grainPattern: CanvasPattern | null = null;
/** Num worker não existe `Image`: o grão chega como ImageBitmap por aqui. */
export function setGrain(src: CanvasImageSource) { grain = src; grainPattern = null; }
function grainFor(ctx: Ctx) {
  if (!grain && typeof Image !== "undefined") { const img = new Image(); img.src = "/grain.webp"; grain = img; }
  const g = grain as (HTMLImageElement | ImageBitmap | null);
  const loading = typeof HTMLImageElement !== "undefined" && g instanceof HTMLImageElement && !g.complete; // num worker não existe HTMLImageElement
  if (!grainPattern && g && !loading) grainPattern = ctx.createPattern(g, "repeat");
  return grainPattern;
}

/** Desenha o papel: preto na frente, branco no verso, normais suavizadas, miolo branco na borda cortada e sombra macia no buraco. */
export function drawCloth(ctx: Ctx, cloth: Cloth, o: DrawOptions) {
  const dpr = ctx.canvas.width / o.w;
  const front = o.front ?? [22, 20, 29];
  const back = o.back ?? [244, 238, 224];
  const D = o.camera ?? 900;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, o.w, o.canvasH);
  ctx.globalAlpha = o.alpha ?? 1;
  const { cols, rows, n } = cloth;
  // posições como desenhadas: o tecido "relaxado" um pouco, para a malha não aparecer como zigue-zague de célula
  let X = cloth.x, Y = cloth.y, Z = cloth.z;
  const passes = o.relax ?? 0;
  if (passes > 0) {
    X = Float32Array.from(X); Y = Float32Array.from(Y); Z = Float32Array.from(Z);
    for (let pass = 0; pass < passes; pass++) {
      const nx2 = Float32Array.from(X), ny2 = Float32Array.from(Y), nz2 = Float32Array.from(Z);
      for (let k = 0; k < n; k++) {
        if (cloth.pinned[k] || cloth.slack[k] <= 0.2 || cloth.gone[k]) continue;
        const i = k % cols, j = (k / cols) | 0;
        let sx = 0, sy = 0, sz = 0, c = 0;
        const take = (m: number, ok: boolean) => { if (ok) { sx += X[m]; sy += Y[m]; sz += Z[m]; c++; } };
        if (i > 0) take(k - 1, !!cloth.hLink[k - 1]?.alive);
        if (i < cols - 1) take(k + 1, !!cloth.hLink[k]?.alive);
        if (j > 0) take(k - cols, !!cloth.vLink[k - cols]?.alive);
        if (j < rows - 1) take(k + cols, !!cloth.vLink[k]?.alive);
        if (!c) continue;
        // na borda cortada só a profundidade: andar de lado puxaria a borda para longe de onde foi cortada
        const w = 0.5;
        nz2[k] = Z[k] + (sz / c - Z[k]) * w;
        if (!cloth.edge[k]) { nx2[k] = X[k] + (sx / c - X[k]) * w; ny2[k] = Y[k] + (sy / c - Y[k]) * w; }
      }
      X = nx2; Y = ny2; Z = nz2;
    }
  }
  const cx = o.w / 2, cy = cloth.h / 2;
  const sx = new Float32Array(n), sy = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    const s = D / (D - Math.min(Z[k], D * 0.6));
    sx[k] = cx + (X[k] - cx) * s;
    sy[k] = o.offsetY + cy + (Y[k] - cy) * s;
  }
  const alive = (l: { alive: boolean } | null) => !!l && l.alive;
  type Tri = { a: number; b: number; c: number; depth: number };
  const tris: Tri[] = [];
  const nx = new Float32Array(n), ny = new Float32Array(n), nz = new Float32Array(n);
  const tn = (a: number, b: number, c: number) => {
    const ex = X[b] - X[a], ey = Y[b] - Y[a], ez = Z[b] - Z[a];
    const fx = X[c] - X[a], fy = Y[c] - Y[a], fz = Z[c] - Z[a];
    return [ey * fz - ez * fy, ez * fx - ex * fz, ex * fy - ey * fx] as const;
  };
  const push = (a: number, b: number, c: number) => {
    if (cloth.gone[a] && cloth.gone[b] && cloth.gone[c]) return;
    tris.push({ a, b, c, depth: (Z[a] + Z[b] + Z[c]) / 3 });
    const [tx, ty, tz] = tn(a, b, c);
    for (const v of [a, b, c]) { nx[v] += tx; ny[v] += ty; nz[v] += tz; }
  };
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const k = j * cols + i, r = k + 1, d = k + cols, rd = d + 1;
    // só desenha triângulos cujos três lados ainda existem: o corte abre um vão de verdade
    if (alive(cloth.hLink[k]) && alive(cloth.vLink[k]) && alive(cloth.d2Link[k])) push(k, r, d);
    if (alive(cloth.vLink[r]) && alive(cloth.hLink[d]) && alive(cloth.d2Link[k])) push(r, rd, d);
  }
  ctx.globalAlpha = o.alpha ?? 1;
  // Frente e verso decididos por VÉRTICE (normal suavizada) e misturados com transição suave: assim a cor não
  // "pisca" de triângulo em triângulo perto do vinco, onde a normal cruza o plano da tela.
  const vFace = new Float32Array(n), vDiff = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    const len = Math.hypot(nx[k], ny[k], nz[k]) || 1;
    vFace[k] = nz[k] / len; // +1 de frente para a câmera, -1 de costas
    vDiff[k] = (nx[k] * L[0] + ny[k] * L[1] + nz[k] * L[2]) / len; // luz sobre a frente (o verso usa o oposto)
  }
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const smooth = (e0: number, e1: number, x: number) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  tris.sort((p, q) => p.depth - q.depth);
  for (const t of tris) {
    const { a, b, c } = t;
    const face = (vFace[a] + vFace[b] + vFace[c]) / 3;
    const diff = (vDiff[a] + vDiff[b] + vDiff[c]) / 3;
    const backW = 1 - smooth(-0.22, 0.22, face); // 0 = frente, 1 = verso, com transição suave no vinco
    // frente: cor do site, um pouco mais clara onde pega luz
    const ff = 0.55 + 0.45 * (Math.max(0, diff) / 0.81);
    const hi = Math.max(0, diff - 0.81) * 120;
    const fr = Math.min(255, front[0] * ff + hi), fg = Math.min(255, front[1] * ff + hi), fb2 = Math.min(255, front[2] * ff + hi * 1.1);
    // verso: papel claro, iluminado pela luz oposta; perto do vinco escurece levemente (o papel dobra, não brilha)
    const bf = 0.7 + 0.3 * Math.abs(diff);
    const crease = 1 - 0.12 * (1 - Math.min(1, Math.abs(face) / 0.4));
    const br = back[0] * bf * crease, bg = back[1] * bf * crease, bb = back[2] * bf * crease;
    const col = `rgb(${mix(fr, br, backW) | 0},${mix(fg, bg, backW) | 0},${mix(fb2, bb, backW) | 0})`;
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(sx[a], sy[a]); ctx.lineTo(sx[b], sy[b]); ctx.lineTo(sx[c], sy[c]); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // a mesma fibra (grão) que a página tem por cima do fundo, para o papel escuro não parecer uma caixa chapada
  const gp = grainFor(ctx);
  if (gp) {
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = 0.016 * (o.alpha ?? 1);
    ctx.fillStyle = gp;
    const gw = (grain as { naturalWidth?: number; width?: number } | null);
    const gsize = gw?.naturalWidth ?? gw?.width ?? 200;
    ctx.scale(200 / gsize, 200 / gsize);
    ctx.fillRect(0, 0, o.w * 2, o.canvasH * 2);
    ctx.restore();
  }
  // borda cortada: o miolo branco do papel aparece como um fio claro
  ctx.strokeStyle = "rgba(255,252,244,.8)";
  ctx.lineWidth = 1.1;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols - 1; i++) {
    const k = j * cols + i;
    const lk = cloth.hLink[k];
    if (!lk || !lk.alive || cloth.gone[k]) continue;
    if (!cloth.edge[k] || !cloth.edge[k + 1] || cloth.pinned[k]) continue;
    ctx.moveTo(sx[k], sy[k]); ctx.lineTo(sx[k + 1], sy[k + 1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
}
