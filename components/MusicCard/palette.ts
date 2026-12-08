/** Extrai duas cores dominantes (vibrantes) do miolo da capa. Exige imagem com CORS. */
export function extractPalette(src: string): Promise<[string, string]> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return reject(new Error("no canvas"));
        // Ignora as barras pretas do topo e da base das thumbnails do YouTube.
        // Capa de álbum (quadrada) usa a imagem inteira; frame de vídeo ignora as barras.
        const square = Math.abs(img.width - img.height) < 2;
        const sy = square ? 0 : img.height * 0.2;
        ctx.drawImage(img, 0, sy, img.width, square ? img.height : img.height * 0.6, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);
        const buckets = new Map<number, { r: number; g: number; b: number; n: number; score: number }>();
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          if (max < 40) continue;
          const sat = max === 0 ? 0 : (max - min) / max;
          const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
          const e = buckets.get(key) ?? { r: 0, g: 0, b: 0, n: 0, score: 0 };
          e.r += r; e.g += g; e.b += b; e.n++; e.score += 0.15 + sat * sat;
          buckets.set(key, e);
        }
        const sorted = [...buckets.values()].sort((a, b) => b.score - a.score);
        const toRgb = (e: { r: number; g: number; b: number; n: number }) => [e.r / e.n, e.g / e.n, e.b / e.n];
        const first = sorted[0] ? toRgb(sorted[0]) : [120, 90, 160];
        const second = sorted.slice(1).map(toRgb).find(c => Math.hypot(c[0] - first[0], c[1] - first[1], c[2] - first[2]) > 70) ?? first;
        const css = (c: number[]) => `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])})`;
        resolve([css(first), css(second)]);
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => reject(new Error("image error"));
    img.src = src;
  });
}
