import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { featured, tracks } from "@/app/_data/music";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "JSON inválido." }, { status: 400 }); }
  const known = new Set([...tracks, ...Object.values(featured)].map(track => track.id));
  if (!body || typeof body !== "object" || Array.isArray(body) || !Object.keys(body).length ||
      Object.entries(body).some(([id, value]) => !known.has(id) || !Number.isSafeInteger(value) || (value as number) < 0)) {
    return Response.json({ error: "Informe IDs conhecidos e segundos inteiros não negativos." }, { status: 400 });
  }
  try {
    const file = path.join(process.cwd(), "app/_data/music.ts");
    let source = await readFile(file, "utf8");
    for (const [id, value] of Object.entries(body)) {
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(\\{\\s*id:\\s*["']${escaped}["'][^{}]*?\\bstart:\\s*)\\d+`, "g");
      let count = 0;
      source = source.replace(pattern, (_, prefix: string) => { count++; return prefix + value; });
      if (count !== 1) throw new Error(`Não foi possível localizar uma única entrada para ${id}.`);
    }
    await writeFile(file, source, "utf8");
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Erro ao salvar." }, { status: 500 });
  }
}
