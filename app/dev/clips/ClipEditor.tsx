"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Track } from "@/app/_data/music";
import styles from "./clips.module.css";

type Player = { getDuration(): number; getCurrentTime(): number; seekTo(time: number, allow: boolean): void; playVideo(): void; pauseVideo(): void; destroy(): void };
type YTWindow = Window & { YT?: { Player: new (el: HTMLElement, options: object) => Player }; onYouTubeIframeAPIReady?: () => void };
const storageKey = "blog-clip-starts";
const format = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;

function ClipCard({ track, start, setStart, clipSeconds }: { track: Track; start: number; setStart: (n: number) => void; clipSeconds: number }) {
  const host = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const seekTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mode = useRef<"clip" | "continuous" | null>(null);
  const latest = useRef({ start, loop: false });
  const dragOffset = useRef(0);
  const [duration, setDuration] = useState(0);
  const [fallbackDuration, setFallbackDuration] = useState(300);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);
  const [loop, setLoop] = useState(false);
  latest.current = { start, loop };
  const total = duration || Math.max(fallbackDuration, start + clipSeconds);
  const max = Math.max(0, Math.floor(total - clipSeconds));
  const change = useCallback((n: number) => {
    const value = Math.max(0, Math.min(max, Math.round(n)));
    setStart(value);
    // Mexer na janela durante o "Ouvir o trecho" mantém o corte no novo fim; só a reprodução contínua é solta.
    if (mode.current === "continuous") mode.current = null;
    if (seekTimer.current) clearTimeout(seekTimer.current);
    seekTimer.current = setTimeout(() => { if (player.current && ready) player.current.seekTo(value, true); }, 150);
  }, [max, ready, setStart]);

  useEffect(() => {
    const w = window as YTWindow;
    let cancelled = false;
    const create = () => {
      if (cancelled || !host.current || !w.YT?.Player) return;
      const el = document.createElement("div"); host.current.appendChild(el);
      player.current = new w.YT.Player(el, { videoId: track.id, width: "100%", height: "100%", playerVars: { controls: 0, playsinline: 1, rel: 0, origin: window.location.origin }, events: {
        onReady: (event: { target: Player }) => { setReady(true); const length = event.target.getDuration(); if (length > 0) setDuration(length); },
        onStateChange: (event: { target: Player }) => { const length = event.target.getDuration(); if (length > 0) setDuration(length); },
        onError: () => { setError(true); mode.current = null; },
      } });
    };
    if (w.YT?.Player) create(); else {
      const previous = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => { previous?.(); create(); };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) { const script = document.createElement("script"); script.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(script); }
    }
    const timer = setInterval(() => {
      const p = player.current;
      if (!p || mode.current !== "clip") return;
      if (p.getCurrentTime() >= latest.current.start + clipSeconds) {
        if (latest.current.loop) { p.seekTo(latest.current.start, true); p.playVideo(); }
        else { p.pauseVideo(); mode.current = null; }
      }
    }, 100);
    return () => { cancelled = true; clearInterval(timer); if (seekTimer.current) clearTimeout(seekTimer.current); try { player.current?.destroy(); } catch {} player.current = null; };
  }, [track.id, clipSeconds]);

  const play = (kind: "clip" | "continuous") => { if (!ready || error || !player.current) return; if (seekTimer.current) clearTimeout(seekTimer.current); mode.current = kind; player.current.seekTo(start, true); player.current.playVideo(); };
  const pointer = (event: PointerEvent<HTMLDivElement>) => { if (!bar.current) return; const rect = bar.current.getBoundingClientRect(); change(((event.clientX - rect.left) / rect.width) * total - dragOffset.current); };
  return <article className={styles.card}>
    <div className={styles.header}><img src={`https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`} alt="" className={styles.thumb} /><div><h2>{track.title}</h2><p>{track.artist}</p></div></div>
    <div className={styles.player} ref={host} aria-label={`Player de ${track.title}`} />
    {error && <p className={styles.error} role="alert">Não foi possível incorporar este vídeo. Abra por http://localhost:3000/dev/clips ou via HTTPS para ouvir. O vídeo também pode ter a incorporação bloqueada.</p>}
    {!duration && <label className={styles.duration}>Duração aproximada em segundos (se o vídeo não carregar): <input type="number" min={clipSeconds} value={fallbackDuration} onChange={e => setFallbackDuration(Math.max(clipSeconds, Number(e.target.value) || clipSeconds))} /></label>}
    <div className={styles.times}><span>{format(start)} — {format(start + clipSeconds)}</span><span>{duration ? format(duration) : `≈ ${format(total)}`}</span></div>
    <div className={styles.timeline} ref={bar} onPointerDown={e => { const rect = e.currentTarget.getBoundingClientRect(); const position = (e.clientX - rect.left) / rect.width * total; dragOffset.current = position >= start && position <= start + clipSeconds ? position - start : clipSeconds / 2; e.currentTarget.setPointerCapture(e.pointerId); pointer(e); }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) pointer(e); }}>
      <div className={styles.window} role="slider" tabIndex={0} aria-label={`Início do trecho de ${track.title}`} aria-valuemin={0} aria-valuemax={max} aria-valuenow={start} aria-valuetext={format(start)} style={{ left: `${start / total * 100}%`, width: `${Math.min(100, clipSeconds / total * 100)}%` }} onKeyDown={e => { if (["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp"].includes(e.key)) { e.preventDefault(); change(start + (e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 5 : 1)); } }} />
    </div>
    <div className={styles.buttons}><button onClick={() => play("clip")} disabled={!ready || error}>▶ Ouvir o trecho</button><button onClick={() => change(start - 1)}>−1s</button><button onClick={() => change(start + 1)}>+1s</button><button onClick={() => play("continuous")} disabled={!ready || error}>Ouvir a partir daqui</button><label><input type="checkbox" checked={loop} onChange={e => setLoop(e.target.checked)} /> Repetir trecho</label></div>
  </article>;
}

export default function ClipEditor({ tracks, featured, clipSeconds, accent }: { tracks: Track[]; featured: Record<string, Track>; clipSeconds: number; accent: string }) {
  const all = [...tracks, ...Object.values(featured)];
  const [starts, setStarts] = useState<Record<string, number>>(() => Object.fromEntries(all.map(t => [t.id, t.start])));
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => { try { const stored = JSON.parse(localStorage.getItem(storageKey) || "{}"); setStarts(old => { const next = { ...old }; for (const id of Object.keys(next)) if (Number.isSafeInteger(stored[id]) && stored[id] >= 0) next[id] = stored[id]; return next; }); } catch {} setLoaded(true); }, []);
  useEffect(() => { if (loaded) { try { localStorage.setItem(storageKey, JSON.stringify(starts)); } catch { setMessage("Não foi possível guardar as escolhas neste navegador."); } } }, [starts, loaded]);
  const copy = async () => { const item = (t: Track) => `{ id: ${JSON.stringify(t.id)}, title: ${JSON.stringify(t.title)}, artist: ${JSON.stringify(t.artist)}, start: ${starts[t.id]} }`; const code = `export const tracks: Track[] = [\n${tracks.map(t => `  ${item(t)},`).join("\n")}\n];\n\nexport const featured = {\n${Object.entries(featured).map(([key, t]) => `  ${key}: ${item(t)},`).join("\n")}\n} satisfies Record<string, Track>;`; try { await navigator.clipboard.writeText(code); setMessage("Código copiado."); } catch { setMessage("Não foi possível copiar automaticamente. Use localhost ou HTTPS."); } };
  const save = async () => { try { const response = await fetch("/api/dev/music-start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(starts) }); const result = await response.json(); setMessage(response.ok ? "Valores salvos em music.ts." : result.error || "Erro ao salvar."); } catch { setMessage("Erro ao salvar em music.ts."); } };
  return <main className={styles.page} style={{ "--accent": accent } as React.CSSProperties}><div className={styles.intro}><p className={styles.eyebrow}>FERRAMENTA DE DESENVOLVIMENTO</p><h1>Escolher trechos</h1><p>Arraste a janela de {clipSeconds} segundos ou use as setas do teclado. Segure Shift para ajustar de 5 em 5 segundos.</p><div className={styles.buttons}><button onClick={copy}>Copiar tudo</button><button onClick={save}>Salvar em music.ts</button></div><p role="status">{message}</p></div>{[["Rotação", tracks], ["Músicas da bio", Object.values(featured)]].map(([label, list]) => <section key={label as string}><h2 className={styles.sectionTitle}>{label as string}</h2><div className={styles.grid}>{(list as Track[]).map(track => <ClipCard key={track.id} track={track} start={starts[track.id]} setStart={n => setStarts(old => ({ ...old, [track.id]: n }))} clipSeconds={clipSeconds} />)}</div></section>)}</main>;
}
