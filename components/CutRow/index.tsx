"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { TimelineYear } from "@/app/_data/profile";
import { TimelineBody } from "@/components/TimelineBody";
import { createDriver, type SimDriver } from "./driver";
import { FALL_PAD, OFFSET } from "./sim";
import styles from "./CutRow.module.css";

export const H = 196; // altura mínima do espaço aberto (px)
export const REST_Y = 10; // altura da regra tracejada (px)
const GROW_MS = 520; // o espaço abre antes de o papel poder ser cortado

type State = "idle" | "cutting" | "falling" | "open";

export const Shears = forwardRef<SVGSVGElement, { className?: string }>(function Shears({ className }, ref) {
  return (
    <svg ref={ref} className={className} viewBox="0 0 26 24" width="26" height="24" aria-hidden="true" focusable="false">
      <g style={{ transformOrigin: "13px 12px", transform: "rotate(-3deg)" }}>
        <path d="M13 12 25 9.4v1.8Z" fill="#e8e4ee" />
        <path d="M13 12 7 6.6" stroke="#cfc8da" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="4.6" cy="5.2" r="2.7" fill="none" stroke="#d9a0a8" strokeWidth="1.6" />
      </g>
      <g style={{ transformOrigin: "13px 12px", transform: "rotate(3deg)" }}>
        <path d="M13 12 25 14.6v-1.8Z" fill="#bdb6c9" />
        <path d="M13 12 7 17.4" stroke="#a79fb6" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="4.6" cy="18.8" r="2.7" fill="none" stroke="#d9a0a8" strokeWidth="1.6" />
      </g>
      <circle cx="13" cy="12" r="1.4" fill="#8f879d" />
    </svg>
  );
});

/**
 * Linha de corte em que o visitante segura a tesoura e corta de verdade: o papel é um tecido simulado
 * (gravidade, tensão, ar) que se solta, enrola e cai conforme a tesoura passa.
 */
export function CutRow({ label, entries }: { label: string; entries: TimelineYear[] }) {
  const [state, setState] = useState<State>("idle");
  const [bump, setBump] = useState(false);
  const [ready, setReady] = useState(false);
  const [openH, setOpenH] = useState(H); // altura do espaço aberto: segue o conteúdo (a continuação da timeline)
  const rowsRef = useRef<HTMLDivElement>(null);
  const dims = useRef({ sheetH: H - REST_Y });
  const stateRef = useRef<State>("idle");
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shearsRef = useRef<SVGSVGElement>(null);
  const driverRef = useRef<SimDriver | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sim = useRef({
    w: 760, ready: false, holding: false, finished: false,
    x: 0, y: 0, angle: 0, phase: 0, lastMove: 0,
        quiet: 0, fallStart: 0, pointerId: -1,
    pending: [] as [number, number, number, number][],
    downX: 0, downY: 0, moved: false,
  });

  const go = useCallback((s: State) => { stateRef.current = s; setState(s); }, []);
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setBlades = (open: number) => {
    const gs = shearsRef.current?.querySelectorAll("g");
    if (!gs) return;
    (gs[0] as SVGGElement).style.transform = `rotate(${-3 - open * 16}deg)`;
    (gs[1] as SVGGElement).style.transform = `rotate(${3 + open * 16}deg)`;
  };
  const placeShears = (x: number, y: number, angle: number) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--sx", `${x}px`);
    el.style.setProperty("--sy", `${REST_Y + y}px`);
    el.style.setProperty("--sr", `${angle}deg`);
  };
  const resetScissors = () => {
    const s = sim.current;
    s.x = 0; s.y = 0; s.angle = 0; s.phase = 0; s.pending = [];
    placeShears(0, 0, 0);
    setBlades(0);
  };
  /** Mede o conteúdo do buraco e define a altura aberta (o papel escuro cobre exatamente essa altura). */
  const measure = () => {
    const content = rowsRef.current?.offsetHeight ?? 0;
    const h = Math.max(H, Math.round(content) + REST_Y);
    dims.current.sheetH = h - REST_Y;
    setOpenH(h);
    return h;
  };
  /** Cria a simulação (em worker, se der) com a largura atual e a altura do buraco. */
  const makeDriver = () => {
    const stage = stageRef.current, canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const w = Math.round(stage.getBoundingClientRect().width) || 760;
    sim.current.w = w;
    driverRef.current?.dispose();
    driverRef.current = createDriver(canvas, w, dims.current.sheetH, e => {
      if (e.type === "open") go("open");
      else {
        // medição opcional (só se a página definir window.__cutPerf = []): tempo de simulação e de desenho por quadro
        const perf = (window as unknown as { __cutPerf?: number[][] }).__cutPerf;
        perf?.push(e.values);
      }
    });
  };

  const begin = () => {
    if (stateRef.current !== "idle") return;
    measure();
    go("cutting");
    const s = sim.current;
    s.ready = false; s.finished = false; s.quiet = 0;
    setReady(false);
    makeDriver();
    later(() => {
      s.ready = true;
      setReady(true);
      // o que foi cortado enquanto o espaço ainda abria corta agora, de uma vez
      const driver = driverRef.current;
      if (driver) for (const seg of s.pending) driver.cut(seg);
      s.pending = [];
      driver?.start(s.holding);
    }, GROW_MS);
  };

  const finish = () => {
    const s = sim.current;
    if (s.finished) return;
    s.finished = true; s.holding = false; s.fallStart = performance.now();
    setBlades(0);
    driverRef.current?.finish(s.x);
    go("falling");
  };

  /** Move a tesoura para (x, y) em coordenadas da folha e corta o caminho percorrido. */
  const moveTo = (rx: number, ry: number) => {
    void ry;
    const s = sim.current;
    // um clique solto na tesoura não abre nada: o corte só começa quando você realmente arrasta
    if (stateRef.current === "idle") {
      if (Math.hypot(rx - s.downX, ry - s.downY) < 6) return;
      begin();
    }
    if (s.finished || stateRef.current !== "cutting") return;
    const w = s.w;
    const x = Math.max(s.x, Math.max(0, Math.min(w, rx))); // a tesoura só avança
    const y = 0;
    const dx = x - s.x, dy = y - s.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.2) return;
    // o segmento percorrido vira corte (um tico mais longo, para não deixar fio inteiro no encontro)
    const ux = dx / d, uy = dy / d;
    const seg: [number, number, number, number] = [s.x - ux * 0.6, s.y - uy * 0.6, x + ux * 0.6, y + uy * 0.6];
    if (s.ready && driverRef.current) driverRef.current.cut(seg);
    else s.pending.push(seg);
    s.x = x; s.y = y;
    s.lastMove = performance.now();
    s.phase += d * 0.28;
    setBlades(Math.max(0, Math.sin(s.phase)));
    placeShears(x, y, s.angle);
    // chegou perto da borda direita: o corte termina (não precisa de precisão de pixel)
    const done = x >= w - 14;
    if (done && s.ready) finish();
  };

  const stageXY = (e: { clientX: number; clientY: number }) => {
    const r = stageRef.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top - REST_Y] as const;
  };

  const onGrab = (e: RPointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    if (reduced() || (st !== "idle" && st !== "cutting") || sim.current.finished) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const [dx, dy] = stageXY(e);
    sim.current.holding = true; sim.current.pointerId = e.pointerId; sim.current.moved = false;
    sim.current.downX = dx; sim.current.downY = dy;
    driverRef.current?.setHolding(true);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!sim.current.holding || e.pointerId !== sim.current.pointerId) return;
    const [x, y] = stageXY(e);
    moveTo(x, y);
  };
  const onRelease = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== sim.current.pointerId) return;
    sim.current.holding = false;
    driverRef.current?.setHolding(false);
    setBlades(0);
    // soltou sem arrastar: só lembra que é para puxar a tesoura
    if (stateRef.current === "idle") { setBump(true); later(() => setBump(false), 700); }
  };

  /** Teclado (Enter/Espaço): corta sozinho, da esquerda para a direita, na mesma velocidade de uma passada firme. */
  const auto = () => {
    // Ações pelo teclado não se animam: abre direto (e o mesmo vale para "reduzir movimento").
    measure();
    go("open");
  };

  const onHitClick = (e: React.MouseEvent) => {
    const st = stateRef.current;
    if (st === "idle") {
      if (e.detail === 0) auto(); // teclado
      else { setBump(true); later(() => setBump(false), 700); } // clique: lembra que é para arrastar a tesoura
    } else if (st === "cutting" && e.detail === 0 && !sim.current.holding) auto();
  };

  useEffect(() => {
    resetScissors();
    const list = timers.current;
    return () => { list.forEach(clearTimeout); driverRef.current?.dispose(); driverRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const opened = state === "open";
  const interactive = state === "idle" || state === "cutting";

  return (
    <div className={styles.root} data-state={state}>
      <button
        type="button"
        className={styles.hit}
        onClick={onHitClick}
        aria-expanded={opened}
        disabled={opened}
        aria-label={`${label}. Arraste a tesoura para cortar, ou pressione Enter`}
      />
      <div ref={stageRef} className={styles.stage} style={state === "cutting" || state === "falling" || state === "open" ? { height: openH } : undefined}>
        <div className={styles.rule} aria-hidden="true" />
        <span className={styles.label} aria-hidden="true">{label}</span>

        <div className={`${styles.wrap} ${(state === "cutting" && ready) || state === "falling" || state === "open" ? styles.visible : ""}`}>
          <div className={styles.paper}>
            <div ref={rowsRef} className={styles.rows}>
              {entries.map(entry => (
                <div key={entry.year} className={styles.row}>
                  <TimelineBody entry={entry} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <canvas ref={canvasRef} className={styles.canvas} style={{ top: REST_Y - OFFSET }} aria-hidden="true" />

        <Shears ref={shearsRef} className={`${styles.shears} ${bump ? styles.bump : ""}`} />

        {interactive && (
          <div
            className={styles.grab}
            onPointerEnter={e => { if (e.pointerType === "mouse" && !sim.current.holding) setBlades(0.35); }}
            onPointerLeave={() => { if (!sim.current.holding) setBlades(0); }}
            onPointerDown={onGrab}
            onPointerMove={onMove}
            onPointerUp={onRelease}
            onPointerCancel={onRelease}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
