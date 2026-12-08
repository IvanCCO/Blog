import { Cloth } from "./cloth";
import { drawCloth } from "./draw";

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** Papel que se corta de verdade: tecido simulado com atrito interno, malha relaxada ao desenhar. */
export const PAPER = { relax: 2, cloth: { bend: 0.3, air: 0.2, viscosity: 0.2 } } as const;
/** Orçamento de quadro: acima disto (ms de simulação + desenho) o papel perde um pouco de detalhe; folgado, ele volta. */
const BUDGET_HIGH = 11;
const BUDGET_LOW = 6;
export const MAX_DPR = 1.5; // o canvas do papel não precisa de 2× (o papel é macio); menos pixels = menos trabalho de pintura
const MAX_STEPS = 4; // no máximo 4 passos (1/120 s) por quadro: acompanha até ~30 fps; abaixo disso a queda fica em câmera lenta em vez de travar
const FIXED = 1 / 120;
export const OFFSET = 11; // margem acima da regra dentro do canvas (px)
export const FALL_PAD = 300; // espaço extra embaixo do canvas, para o papel cair

export type SimEvent = { type: "open" } | { type: "perf"; values: number[] };
export type SimOptions = {
  w: number;
  /** Altura da folha escura (px). */
  h: number;
  schedule: (cb: (now: number) => void) => void;
  emit: (e: SimEvent) => void;
};

/**
 * A simulação do papel e seu laço de animação, sem tocar no DOM: roda igual na thread principal
 * (canvas comum) e num Web Worker (OffscreenCanvas).
 */
export class PaperSim {
  private cloth: Cloth;
  private running = false;
  private finished = false;
  private holding = false;
  private quiet = 0;
  private fallStart = 0;
  private acc = 0;
  private last = 0;
  private quality = { relax: PAPER.relax as number, iters: 7, ema: 0, frames: 0 };

  constructor(private ctx: Ctx, private o: SimOptions) {
    this.cloth = new Cloth({ w: o.w, h: o.h, ...PAPER.cloth });
  }

  private paint() {
    drawCloth(this.ctx, this.cloth, { w: this.o.w, canvasH: OFFSET + this.o.h + FALL_PAD, offsetY: OFFSET, relax: this.quality.relax });
  }

  /** Desenha a folha inteira (antes do primeiro corte) e começa a simular. */
  start(holding: boolean) {
    this.holding = holding;
    this.paint();
    this.run();
  }

  setHolding(v: boolean) { this.holding = v; if (v) this.run(); }

  cut(x0: number, y0: number, x1: number, y1: number) {
    this.cloth.cut(x0, y0, x1, y1);
    this.run();
  }

  finish(x: number) {
    if (this.finished) return;
    this.finished = true; this.holding = false; this.fallStart = performance.now();
    this.cloth.cut(x - 4, 0, this.o.w + 8, 0, 1.6);
    this.run();
  }

  dismiss() { this.running = false; this.cloth.dismissFree(); this.paint(); }

  private run() {
    if (this.running) return;
    this.running = true; this.last = performance.now(); this.acc = 0; this.quiet = 0;
    this.o.schedule(this.tick);
  }

  private tick = (now: number) => {
    if (!this.running) return;
    const cloth = this.cloth, q = this.quality;
    this.acc += Math.min(0.05, (now - this.last) / 1000); this.last = now;
    let steps = 0;
    const t0 = performance.now();
    while (this.acc >= FIXED && steps < MAX_STEPS) { cloth.step(FIXED); this.acc -= FIXED; steps++; }
    if (this.acc >= FIXED) this.acc = 0; // não deu tempo: descarta o atraso em vez de acumular (evita a espiral de lentidão)
    const t1 = performance.now();
    this.paint();
    const t2 = performance.now();
    this.o.emit({ type: "perf", values: [t1 - t0, t2 - t1, steps] });
    // orçamento de quadro: se o aparelho está apertado, o papel perde um pouco de detalhe; folgado, volta
    q.ema = q.frames === 0 ? t2 - t0 : q.ema * 0.85 + (t2 - t0) * 0.15;
    if (++q.frames % 6 === 0) {
      if (q.ema > BUDGET_HIGH) { if (q.iters > 4) q.iters--; else if (q.relax > 1) q.relax--; }
      else if (q.ema < BUDGET_LOW) { if (q.relax < PAPER.relax) q.relax++; else if (q.iters < 7) q.iters++; }
      cloth.iters = q.iters;
    }
    if (this.finished) {
      if (!cloth.freeCount() || now - this.fallStart > 6500) {
        cloth.dismissFree();
        this.paint();
        this.running = false;
        this.o.emit({ type: "open" });
        return;
      }
    } else {
      this.quiet = this.holding || cloth.isMoving() ? 0 : this.quiet + 1;
      if (this.quiet > 40) { this.running = false; return; } // sossegou: para até o próximo corte
    }
    this.o.schedule(this.tick);
  };
}
