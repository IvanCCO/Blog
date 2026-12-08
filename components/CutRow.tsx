"use client";

import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import styles from "./CutRow.module.css";

export type CutPhoto = { year: string; src: string; alt: string };

const CLOSE_MS = 860;
const N = 28;
const CENTER = 0.34; // a linha do corte fica no terço de cima: o pano cede para baixo (gravidade)
const OPEN_H = 196; // altura do buraco aberto (px) — igual ao CSS
const REST_Y = 10; // altura da regra tracejada (px)
const CUT_MS = 2600;
const FALL_MS = 950;

/** Pseudo-aleatório determinístico (servidor e cliente iguais). */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

type Shape = { env: number[]; nTop: number[]; nBot: number[]; sag: number[] };
function makeShape(seed: number, jag: number, grow: number): Shape {
  const r = rng(seed);
  const xs = Array.from({ length: N }, (_, i) => i / (N - 1));
  return {
    env: xs.map(x => Math.pow(Math.sin(Math.PI * x), 0.6) * grow),
    nTop: xs.map((_, i) => (i === 0 || i === N - 1 ? 0 : (r() - 0.5) * 2 * jag)),
    nBot: xs.map((_, i) => (i === 0 || i === N - 1 ? 0 : (r() - 0.5) * 2 * jag)),
    sag: xs.map(x => Math.sin(Math.PI * x)),
  };
}

type Pt = readonly [number, number];
const clamp = (v: number) => Math.max(0, Math.min(100, v));

/** Contorno (em %) : borda de cima da esquerda p/ direita, depois a de baixo da direita p/ esquerda. */
function outline(shape: Shape, pTop: number, pBot: number, noise = 1): Pt[] {
  const c = CENTER * 100;
  const top = shape.env.map((e, i) => [(i / (N - 1)) * 100, clamp(c - c * 0.82 * e * pTop + shape.nTop[i] * pTop * noise)] as const);
  const bot = shape.env.map((e, i) => [(i / (N - 1)) * 100, clamp(c + (100 - c) * 0.86 * e * pBot + shape.sag[i] * 4 * pBot + shape.nBot[i] * pBot * noise)] as const).reverse();
  return [...top, ...bot];
}
const toPolygon = (pts: Pt[]) => `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(", ")})`;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

const Shears = forwardRef<SVGSVGElement, { className?: string }>(function Shears({ className }, ref) {
  return (
    <svg ref={ref} className={className} viewBox="0 0 26 24" width="26" height="24" aria-hidden="true" focusable="false">
      <g className={styles.bladeA}>
        <path d="M13 12 25 9.4v1.8Z" fill="#e8e4ee" />
        <path d="M13 12 7 6.6" stroke="#cfc8da" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="4.6" cy="5.2" r="2.7" fill="none" stroke="#d9a0a8" strokeWidth="1.6" />
      </g>
      <g className={styles.bladeB}>
        <path d="M13 12 25 14.6v-1.8Z" fill="#bdb6c9" />
        <path d="M13 12 7 17.4" stroke="#a79fb6" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="4.6" cy="18.8" r="2.7" fill="none" stroke="#d9a0a8" strokeWidth="1.6" />
      </g>
      <circle cx="13" cy="12" r="1.4" fill="#8f879d" />
    </svg>
  );
});

const LINT = [8, 17, 26, 35, 44, 53, 62, 71, 80, 90].map((x, i) => ({ x, d: 120 + ((i * 97) % 5) * 70, r: ((i * 53) % 90) - 40, f: 90 + ((i * 41) % 5) * 22, s: 3 + (i % 3) }));

/**
 * Linha de corte clicável: a tesoura percorre o contorno do rasgo, recorta o "pano" do site,
 * o pedaço cai com a gravidade e revela um buraco de papel com fotos de vários anos.
 */
export function CutRow({ label, photos }: { label: string; photos: CutPhoto[] }) {
  const [state, setState] = useState<"idle" | "cutting" | "falling" | "open" | "closing">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raf = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const pieceRef = useRef<HTMLDivElement>(null);
  const shearsRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGPolylineElement>(null);
  const progress = useRef({ top: 1, bot: 1 });
  const angle = useRef(0);

  const paper = useMemo(() => makeShape(7, 2.6, 0.97), []);
  // Caminho da tesoura: sai da regra, desce até a ponta esquerda, contorna o rasgo por cima e volta por baixo.
  const path = useMemo(() => {
    const jag = outline(paper, 1, 1);
    const smooth = outline(paper, 1, 1, 0);
    const start: Pt = [0, (REST_Y / OPEN_H) * 100];
    return { jag: [start, ...jag, jag[0]] as Pt[], smooth: [start, ...smooth, smooth[0]] as Pt[] };
  }, [paper]);

  const paintShape = (top: number, bot: number) => {
    progress.current = { top, bot };
    if (paperRef.current) paperRef.current.style.clipPath = toPolygon(outline(paper, top, bot));
    if (pieceRef.current) pieceRef.current.style.clipPath = toPolygon(outline(paper, 1, 1));
  };

  const placeShears = (u: number, w: number) => {
    // posição (do contorno irregular) e ângulo (do contorno suavizado) no índice fracionário u
    const { jag, smooth } = path;
    const i = Math.min(jag.length - 2, Math.floor(u));
    const f = u - i;
    const x = (jag[i][0] + (jag[i + 1][0] - jag[i][0]) * f) / 100 * w;
    const y = (jag[i][1] + (jag[i + 1][1] - jag[i][1]) * f) / 100 * OPEN_H;
    const a = Math.max(0, i - 2), b = Math.min(smooth.length - 1, i + 3);
    const target = (Math.atan2(((smooth[b][1] - smooth[a][1]) / 100) * OPEN_H, ((smooth[b][0] - smooth[a][0]) / 100) * w) * 180) / Math.PI;
    // a tesoura gira de forma suave nas curvas, sem "estalar" de um ângulo para o outro
    let delta = ((target - angle.current + 540) % 360) - 180;
    angle.current += delta * 0.2;
    const el = shearsRef.current;
    if (el) {
      el.style.setProperty("--sx", `${x}px`);
      el.style.setProperty("--sy", `${y}px`);
      el.style.setProperty("--sr", `${angle.current}deg`);
    }
    // a linha cortada acompanha a tesoura (o trecho de aproximação, antes do contorno, não é corte)
    const line = lineRef.current;
    if (line) {
      if (i < 1) line.setAttribute("points", "");
      else {
        const pts = jag.slice(1, i + 1).map(([px, py]) => `${px.toFixed(2)},${py.toFixed(2)}`);
        pts.push(`${(jag[i][0] + (jag[i + 1][0] - jag[i][0]) * f).toFixed(2)},${(jag[i][1] + (jag[i + 1][1] - jag[i][1]) * f).toFixed(2)}`);
        line.setAttribute("points", pts.join(" "));
      }
    }
  };

  const resetShears = () => {
    const el = shearsRef.current;
    if (el) { el.style.setProperty("--sx", "0px"); el.style.setProperty("--sy", `${REST_Y}px`); el.style.setProperty("--sr", "0deg"); }
    angle.current = 0;
    lineRef.current?.setAttribute("points", "");
  };

  useEffect(() => {
    paintShape(1, 1); // forma final (fica escondida sob o pano até o pedaço cair)
    resetShears();
    return () => { if (timer.current) clearTimeout(timer.current); if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const runCut = () => {
    const w = stageRef.current?.getBoundingClientRect().width ?? 760;
    const last = path.jag.length - 1;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / CUT_MS);
      placeShears(easeInOutSine(t) * last, w);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else { setState("falling"); timer.current = setTimeout(() => setState("open"), FALL_MS); }
    };
    raf.current = requestAnimationFrame(tick);
  };

  const closeUp = () => {
    const from = { ...progress.current };
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 760);
      const u = easeInOutCubic(t);
      paintShape(from.top * (1 - u), from.bot * (1 - u));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const click = () => {
    if (state === "idle") {
      if (reduced()) { setState("open"); return; }
      setState("cutting");
      timer.current = setTimeout(runCut, 380); // espera o espaço abrir
    } else if (state === "open") {
      setState("closing");
      resetShears(); // a tesoura volta escondida para o início da linha e reaparece no fim
      if (reduced()) { paintShape(1, 1); resetShears(); setState("idle"); return; }
      closeUp();
      timer.current = setTimeout(() => { paintShape(1, 1); resetShears(); setState("idle"); }, CLOSE_MS);
    }
  };

  const opened = state === "open";

  return (
    <div className={styles.root} data-state={state}>
      <button type="button" className={styles.hit} onClick={click} aria-expanded={opened} aria-label={`${label}. ${opened ? "Clique para costurar de volta" : "Clique para cortar"}`} />
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.rule} aria-hidden="true" />
        <span className={styles.label} aria-hidden="true">{label}</span>

        <div className={styles.holeWrap}>
          <div ref={paperRef} className={styles.paper}>
            <div className={styles.content} data-show={opened || state === "closing"}>
              <ul className={styles.photos}>
                {photos.map((photo, i) => (
                  <li key={photo.year} className={styles.polaroid} style={{ ["--i" as string]: i, ["--tilt" as string]: `${[-3.5, 2.5, -2, 3.5][i % 4]}deg` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.alt} width={96} height={96} loading="lazy" />
                    <span>{photo.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* O pedaço de pano recortado: cobre o buraco até a tesoura terminar, depois cai */}
        <div ref={pieceRef} className={styles.piece} aria-hidden="true" />

        {/* Linha do corte, desenhada junto com a tesoura */}
        <svg className={styles.cutline} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline ref={lineRef} points="" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>

        {/* Fiapos que se soltam do rasgo e caem */}
        <div className={styles.lint} aria-hidden="true">
          {LINT.map((l, i) => <span key={i} style={{ ["--x" as string]: `${l.x}%`, ["--d" as string]: `${l.d}ms`, ["--r" as string]: `${l.r}deg`, ["--f" as string]: `${l.f}px`, ["--s" as string]: `${l.s}px` }} />)}
        </div>

        <Shears ref={shearsRef} className={styles.shears} />
      </div>
    </div>
  );
}
