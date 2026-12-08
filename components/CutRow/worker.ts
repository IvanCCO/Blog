import { PaperSim, type SimEvent } from "./sim";
import { setGrain } from "./draw";

const scope = self as unknown as {
  postMessage: (message: unknown) => void;
  requestAnimationFrame?: (cb: (time: number) => void) => number;
  onmessage: (event: MessageEvent) => void;
};
let sim: PaperSim | null = null;
const schedule = (fn: (time: number) => void) => {
  if (scope.requestAnimationFrame) scope.requestAnimationFrame(fn);
  else setTimeout(() => fn(performance.now()), 16);
};

scope.onmessage = ({ data }) => {
  switch (data.type) {
    case "init": {
      const canvas = data.canvas as OffscreenCanvas;
      canvas.width = Math.round(data.w * data.dpr); canvas.height = Math.round(data.canvasH * data.dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      sim = new PaperSim(ctx, { w: data.w, h: data.h, schedule, emit: (e: SimEvent) => scope.postMessage(e) });
      fetch(data.grain).then(r => r.blob()).then(createImageBitmap).then(setGrain).catch(() => {});
      break;
    }
    case "start": sim?.start(data.holding); break;
    case "cut": sim?.cut(data.a, data.b, data.c, data.d); break;
    case "holding": sim?.setHolding(data.value); break;
    case "finish": sim?.finish(data.x); break;
    case "dismiss": sim?.dismiss(); break;
  }
};
