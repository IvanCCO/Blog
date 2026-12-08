import { FALL_PAD, MAX_DPR, OFFSET, PaperSim, type SimEvent } from "./sim";

/** O que o componente precisa da simulação, esteja ela na thread principal ou num worker. */
export type SimDriver = {
  start(holding: boolean): void;
  cut(seg: readonly [number, number, number, number]): void;
  setHolding(v: boolean): void;
  finish(x: number): void;
  dispose(): void;
};

const GRAIN = "/grain.webp";

/** Worker + OffscreenCanvas quando o navegador suporta (a página não trava); senão, a mesma simulação na thread principal. */
export function createDriver(canvas: HTMLCanvasElement, w: number, h: number, emit: (e: SimEvent) => void): SimDriver {
  const dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);
  const canvasH = OFFSET + h + FALL_PAD;
  canvas.style.width = `${w}px`; canvas.style.height = `${canvasH}px`;

  if (typeof Worker !== "undefined" && typeof OffscreenCanvas !== "undefined" && "transferControlToOffscreen" in canvas) {
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
      const off = canvas.transferControlToOffscreen();
      worker.onmessage = (e: MessageEvent<SimEvent>) => emit(e.data);
      worker.postMessage({ type: "init", canvas: off, w, h, canvasH, dpr, grain: GRAIN }, [off]);
      return {
        start: holding => worker.postMessage({ type: "start", holding }),
        cut: ([a, b, c, d]) => worker.postMessage({ type: "cut", a, b, c, d }),
        setHolding: value => worker.postMessage({ type: "holding", value }),
        finish: x => worker.postMessage({ type: "finish", x }),
        dispose: () => worker.terminate(),
      };
    } catch {
      // cai para a thread principal (o canvas ainda não foi transferido se o Worker falhou ao nascer)
    }
  }

  canvas.width = Math.round(w * dpr); canvas.height = Math.round(canvasH * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return { start() {}, cut() {}, setHolding() {}, finish() {}, dispose() {} };
  const sim = new PaperSim(ctx, { w, h, schedule: cb => requestAnimationFrame(cb), emit });
  return {
    start: holding => sim.start(holding),
    cut: ([a, b, c, d]) => sim.cut(a, b, c, d),
    setHolding: v => sim.setHolding(v),
    finish: x => sim.finish(x),
    dispose: () => {},
  };
}
