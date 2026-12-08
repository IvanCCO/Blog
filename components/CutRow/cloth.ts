/**
 * Papel/tecido em Verlet 3D, em canvas 2D (sem WebGPU).
 * Partículas em grade ligadas por fios (estrutura, cisalhamento e dobra). A tesoura corta fios;
 * o que perde a ligação com os pinos passa a cair com a gravidade.
 *
 * Coordenadas da folha: x de 0 a w; y = 0 é a linha do corte (a regra tracejada); a folha vai até y = h.
 * A linha de partículas 0 fica em y = -cell/2, logo acima da regra, e é a que está presa à página.
 */
export type PinRule = (i: number, j: number, cols: number, rows: number) => boolean;

export type ClothOptions = {
  w: number;
  h: number;
  cell?: number;
  /** Quais partículas ficam presas à página (padrão: só a linha de cima). */
  pin?: PinRule;
  /** Rigidez de dobra: papel mole (0.08) a cartolina (0.5). */
  bend?: number;
  /** Gravidade em px/s². */
  gravity?: number;
  /** Quanto o ar freia o papel de frente (0 a 0.4). */
  air?: number;
  /** Atrito interno: cada partícula mistura sua velocidade com a dos vizinhos (0 a 0.3). Mata o tremor de uma célula. */
  viscosity?: number;
  /** Iterações de restrição por passo (padrão 7). */
  iters?: number;
};

type Link = { a: number; b: number; rest: number; k: number; alive: boolean; structural: boolean };

export class Cloth {
  readonly w: number;
  readonly h: number;
  readonly cols: number;
  readonly rows: number;
  readonly n: number;
  readonly cell: number;
  readonly x: Float32Array;
  readonly y: Float32Array;
  readonly z: Float32Array;
  readonly px: Float32Array;
  readonly py: Float32Array;
  readonly pz: Float32Array;
  readonly ox: Float32Array; // posição de repouso (para testar o corte)
  readonly oy: Float32Array;
  readonly pinned: Uint8Array;
  /** 1 = a partícula perdeu algum fio no corte (é borda cortada). */
  readonly edge: Uint8Array;
  /** 1 = saiu da área visível; deixa de ser simulada e desenhada. */
  readonly gone: Uint8Array;
  readonly links: Link[] = [];
  readonly hLink: (Link | null)[];
  readonly vLink: (Link | null)[];
  readonly d1Link: (Link | null)[];
  readonly d2Link: (Link | null)[];
  /** Peso da gravidade por partícula: 0.12 (esticada) a 1 (solta). */
  readonly slack: Float32Array;
  bend: number;
  gravity: number;
  air: number;
  viscosity: number;
  /** Iterações de restrição por passo; pode baixar em tempo de execução se o aparelho não aguentar. */
  iters: number;
  private vxs = new Float32Array(0);
  private vys = new Float32Array(0);
  private vzs = new Float32Array(0);
  private attached: Uint8Array;
  /** 1 = parte da página esticada: não se mexe e age como pino (a simulação só trabalha no que está solto). */
  private isStatic: Uint8Array;
  private active: Int32Array = new Int32Array(0);
  private activeParticles: Int32Array = new Int32Array(0);
  private la = new Int32Array(0);
  private lb = new Int32Array(0);
  private lrest = new Float32Array(0);
  private lk = new Float32Array(0);
  private lstruct = new Uint8Array(0);
  floorY: number;

  constructor(o: ClothOptions) {
    this.w = o.w;
    this.h = o.h;
    const cell = o.cell ?? 11;
    this.cell = cell;
    this.cols = Math.max(14, Math.round(o.w / cell)) + 1;
    this.rows = Math.round(o.h / cell) + 2;
    this.n = this.cols * this.rows;
    this.bend = o.bend ?? 0.12;
    this.gravity = o.gravity ?? 1700;
    this.air = o.air ?? 0.15;
    this.viscosity = o.viscosity ?? 0;
    this.iters = o.iters ?? 7;
    this.vxs = new Float32Array(this.n); this.vys = new Float32Array(this.n); this.vzs = new Float32Array(this.n);
    this.floorY = o.h + 300;
    const n = this.n;
    this.x = new Float32Array(n); this.y = new Float32Array(n); this.z = new Float32Array(n);
    this.px = new Float32Array(n); this.py = new Float32Array(n); this.pz = new Float32Array(n);
    this.ox = new Float32Array(n); this.oy = new Float32Array(n);
    this.pinned = new Uint8Array(n); this.edge = new Uint8Array(n); this.gone = new Uint8Array(n);
    this.slack = new Float32Array(n).fill(0.12);
    this.attached = new Uint8Array(n).fill(1);
    this.isStatic = new Uint8Array(n).fill(1);
    this.hLink = new Array(n).fill(null); this.vLink = new Array(n).fill(null);
    this.d1Link = new Array(n).fill(null); this.d2Link = new Array(n).fill(null);
    const sx = o.w / (this.cols - 1), sy = o.h / (this.rows - 2);
    const pin = o.pin ?? ((_i, j) => j === 0);
    for (let j = 0; j < this.rows; j++) for (let i = 0; i < this.cols; i++) {
      const k = j * this.cols + i;
      const x = i * sx, y = (j - 0.5) * sy;
      this.x[k] = this.px[k] = this.ox[k] = x;
      this.y[k] = this.py[k] = this.oy[k] = y;
      if (pin(i, j, this.cols, this.rows)) this.pinned[k] = 1;
    }
    const add = (a: number, b: number, kk: number, structural: boolean) => {
      const l: Link = { a, b, rest: Math.hypot(this.x[a] - this.x[b], this.y[a] - this.y[b]), k: kk, alive: true, structural };
      this.links.push(l);
      return l;
    };
    for (let j = 0; j < this.rows; j++) for (let i = 0; i < this.cols; i++) {
      const k = j * this.cols + i;
      if (i + 1 < this.cols) this.hLink[k] = add(k, k + 1, 1, true);
      if (j + 1 < this.rows) this.vLink[k] = add(k, k + this.cols, 1, true);
      if (i + 1 < this.cols && j + 1 < this.rows) {
        this.d1Link[k] = add(k, k + this.cols + 1, 0.55, true);
        this.d2Link[k] = add(k + 1, k + this.cols, 0.55, true);
      }
      if (i + 2 < this.cols) add(k, k + 2, this.bend, false); // dobra
      if (j + 2 < this.rows) add(k, k + 2 * this.cols, this.bend, false);
    }
    const m = this.links.length;
    this.la = new Int32Array(m); this.lb = new Int32Array(m); this.lrest = new Float32Array(m); this.lk = new Float32Array(m); this.lstruct = new Uint8Array(m);
    this.links.forEach((l, q) => { this.la[q] = l.a; this.lb[q] = l.b; this.lrest[q] = l.rest; this.lk[q] = l.k; this.lstruct[q] = l.structural ? 1 : 0; });
    this.rebuildActive();
  }

  /** Lista só o que precisa ser simulado: fios vivos que tocam alguma partícula solta. */
  private rebuildActive() {
    const act: number[] = [];
    this.links.forEach((l, q) => { if (l.alive && !(this.isStatic[l.a] && this.isStatic[l.b])) act.push(q); });
    this.active = Int32Array.from(act);
    const ap: number[] = [];
    for (let k = 0; k < this.n; k++) if (!this.isStatic[k] && !this.pinned[k]) ap.push(k);
    this.activeParticles = Int32Array.from(ap);
  }

  /** Corta todos os fios que cruzam o segmento (x0,y0)-(x1,y1) (coordenadas da folha). Devolve quantos cortou. */
  cut(x0: number, y0: number, x1: number, y1: number, lift = 1.4): number {
    let removed = 0;
    for (const l of this.links) {
      if (!l.alive || !l.structural) continue;
      if (!segIntersect(x0, y0, x1, y1, this.ox[l.a], this.oy[l.a], this.ox[l.b], this.oy[l.b])) continue;
      l.alive = false; removed++;
      this.edge[l.a] = 1; this.edge[l.b] = 1;
      // a lâmina de baixo desliza sob o papel e levanta o lábio do corte
      const low = this.oy[l.a] > this.oy[l.b] ? l.a : l.b;
      if (!this.pinned[low]) this.pz[low] = this.z[low] - lift * (0.7 + Math.random() * 0.6);
    }
    // fios de dobra que atravessam o corte também se vão
    if (removed) {
      for (const l of this.links) if (l.alive && !l.structural && segIntersect(x0, y0, x1, y1, this.ox[l.a], this.oy[l.a], this.ox[l.b], this.oy[l.b])) l.alive = false;
      this.recompute();
    }
    return removed;
  }

  /** Quem ainda está preso à página e a que distância (em fios) está de uma borda cortada. */
  private recompute() {
    const { cols, rows, n } = this;
    const attached = new Uint8Array(n);
    const queue: number[] = [];
    for (let k = 0; k < n; k++) if (this.pinned[k]) { attached[k] = 1; queue.push(k); }
    const neighbors = (k: number, fn: (m: number) => void) => {
      const i = k % cols, j = (k / cols) | 0;
      if (i > 0 && this.hLink[k - 1]?.alive) fn(k - 1);
      if (i < cols - 1 && this.hLink[k]?.alive) fn(k + 1);
      if (j > 0 && this.vLink[k - cols]?.alive) fn(k - cols);
      if (j < rows - 1 && this.vLink[k]?.alive) fn(k + cols);
      if (i < cols - 1 && j < rows - 1 && this.d1Link[k]?.alive) fn(k + cols + 1);
      if (i > 0 && j < rows - 1 && this.d2Link[k - 1]?.alive) fn(k + cols - 1);
      if (i > 0 && j > 0 && this.d1Link[k - cols - 1]?.alive) fn(k - cols - 1);
      if (i < cols - 1 && j > 0 && this.d2Link[k - cols]?.alive) fn(k - cols + 1);
    };
    for (let q = 0; q < queue.length; q++) neighbors(queue[q], m => { if (!attached[m]) { attached[m] = 1; queue.push(m); } });
    this.attached = attached;
    // distância em fios até a borda cortada: perto do corte o papel está frouxo
    const R = 26;
    const hop = new Int16Array(n).fill(-1);
    const q2: number[] = [];
    for (let k = 0; k < n; k++) if (this.edge[k]) { hop[k] = 0; q2.push(k); }
    for (let q = 0; q < q2.length; q++) {
      const k = q2[q];
      if (hop[k] >= R) continue;
      neighbors(k, m => { if (hop[m] < 0) { hop[m] = hop[k] + 1; q2.push(m); } });
    }
    for (let k = 0; k < n; k++) {
      const loose = !attached[k] ? 1 : hop[k] < 0 ? 0 : Math.max(0, 1 - hop[k] / R);
      this.slack[k] = 0.12 + 0.88 * loose;
    }
    for (let k = 0; k < n; k++) this.isStatic[k] = attached[k] && this.slack[k] <= 0.2 ? 1 : 0;
    this.rebuildActive();
  }

  isFree(k: number) { return !this.attached[k] && !this.pinned[k]; }

  freeCount(): number {
    let c = 0;
    for (let k = 0; k < this.n; k++) if (this.isFree(k) && !this.gone[k]) c++;
    return c;
  }

  freeFraction(): number {
    let c = 0;
    for (let k = 0; k < this.n; k++) if (!this.attached[k]) c++;
    return c / this.n;
  }

  step(dt: number) {
    const { cols, rows } = this;
    const ap = this.activeParticles;
    // atrito interno: os vizinhos "arrastam" uns aos outros para a mesma velocidade (mata o zigue-zague de uma célula)
    const visc = this.viscosity;
    if (visc > 0) {
      const { vxs, vys, vzs } = this;
      for (let q = 0; q < ap.length; q++) {
        const k = ap[q];
        vxs[k] = this.x[k] - this.px[k]; vys[k] = this.y[k] - this.py[k]; vzs[k] = this.z[k] - this.pz[k];
      }
      for (let q = 0; q < ap.length; q++) {
        const k = ap[q];
        const i = k % cols, j = (k / cols) | 0;
        let sx = 0, sy = 0, sz = 0, c = 0;
        const add = (m: number, linkAlive: boolean) => {
          if (!linkAlive) return;
          // vizinho esticado (estático) tem velocidade 0; os soltos têm a deles
          const moving = !this.isStatic[m] && !this.pinned[m];
          sx += moving ? vxs[m] : 0; sy += moving ? vys[m] : 0; sz += moving ? vzs[m] : 0; c++;
        };
        if (i > 0) add(k - 1, !!this.hLink[k - 1]?.alive);
        if (i < cols - 1) add(k + 1, !!this.hLink[k]?.alive);
        if (j > 0) add(k - cols, !!this.vLink[k - cols]?.alive);
        if (j < rows - 1) add(k + cols, !!this.vLink[k]?.alive);
        if (!c) continue;
        const a = visc * this.slack[k];
        this.px[k] = this.x[k] - (vxs[k] * (1 - a) + (sx / c) * a);
        this.py[k] = this.y[k] - (vys[k] * (1 - a) + (sy / c) * a);
        this.pz[k] = this.z[k] - (vzs[k] * (1 - a) + (sz / c) * a);
      }
    }
    for (let q = 0; q < ap.length; q++) {
      const k = ap[q];
      if (this.gone[k]) continue;
      const i = k % cols, j = (k / cols) | 0;
      const free = this.slack[k];
      let vx = (this.x[k] - this.px[k]) * 0.995, vy = (this.y[k] - this.py[k]) * 0.995, vz = (this.z[k] - this.pz[k]) * 0.985;
      // ar: de lado o papel escorrega, de frente é freado (por isso balança e flutua em vez de cair como uma tábua)
      const l = k - (i > 0 ? 1 : 0), r = k + (i < cols - 1 ? 1 : 0), u = k - (j > 0 ? cols : 0), d = k + (j < rows - 1 ? cols : 0);
      const ax = this.x[r] - this.x[l], ay = this.y[r] - this.y[l], az = this.z[r] - this.z[l];
      const bx = this.x[d] - this.x[u], by = this.y[d] - this.y[u], bz = this.z[d] - this.z[u];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const vn = vx * nx + vy * ny + vz * nz;
      const drag = this.air * free;
      vx -= vn * nx * drag; vy -= vn * ny * drag; vz -= vn * nz * drag;
      this.px[k] = this.x[k]; this.py[k] = this.y[k]; this.pz[k] = this.z[k];
      this.x[k] += vx; this.y[k] += vy + this.gravity * free * dt * dt; this.z[k] += vz;
    }
    const act = this.active, la = this.la, lb = this.lb, lrest = this.lrest, lk = this.lk, lstruct = this.lstruct;
    const X = this.x, Y = this.y, Z = this.z, pinned = this.pinned, stat = this.isStatic, gone = this.gone;
    const bend = this.bend;
    for (let it = 0; it < this.iters; it++) {
      for (let q = 0; q < act.length; q++) {
        const id = act[q], a = la[id], b = lb[id];
        if (gone[a] || gone[b]) continue;
        const dx = X[b] - X[a], dy = Y[b] - Y[a], dz = Z[b] - Z[a];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        const diff = ((dist - lrest[id]) / dist) * (lstruct[id] ? lk[id] : bend);
        const wa = pinned[a] || stat[a] ? 0 : 1, wb = pinned[b] || stat[b] ? 0 : 1, wsum = wa + wb;
        if (!wsum) continue;
        const fa = (wa / wsum) * diff, fb = (wb / wsum) * diff;
        X[a] += dx * fa; Y[a] += dy * fa; Z[a] += dz * fa;
        X[b] -= dx * fb; Y[b] -= dy * fb; Z[b] -= dz * fb;
      }
      // nada passa por trás do plano da página: o papel solto fica à frente dela
      for (let q = 0; q < ap.length; q++) { const k = ap[q]; if (Z[k] < 0) { Z[k] = 0; this.pz[k] = Math.min(this.pz[k], 0); } }
    }
    for (let q = 0; q < ap.length; q++) { const k = ap[q]; if (Y[k] > this.floorY) gone[k] = 1; }
  }

  /** Marca como "foi embora" tudo que está solto (para encerrar a queda). */
  dismissFree() {
    for (let k = 0; k < this.n; k++) if (this.isFree(k)) this.gone[k] = 1;
  }

  /** Há papel solto balançando ainda (para saber se a simulação precisa continuar)? */
  isMoving(): boolean {
    for (let k = 0; k < this.n; k++) {
      if (this.pinned[k] || this.gone[k]) continue;
      if (!this.attached[k] || this.slack[k] > 0.2) return true;
    }
    return false;
  }
}

function segIntersect(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number): boolean {
  const d1x = bx - ax, d1y = by - ay, d2x = dx - cx, d2y = dy - cy;
  const den = d1x * d2y - d1y * d2x;
  if (Math.abs(den) < 1e-9) return false;
  const t = ((cx - ax) * d2y - (cy - ay) * d2x) / den;
  const u = ((cx - ax) * d1y - (cy - ay) * d1x) / den;
  return t >= 0 && t <= 1 && u >= 0 && u < 1;
}
