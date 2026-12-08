"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiPause, FiPlay, FiSkipForward } from "react-icons/fi";
import { clipSeconds, featured, tracks as rotation, type Track } from "@/app/_data/music";
import { onPlayRequest, setNowPlaying } from "./playerBus";
import { extractPalette } from "./palette";
import styles from "./MusicCard.module.css";

type YTPlayer = {
  loadVideoById: (o: { videoId: string; startSeconds: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (v: number) => void;
  destroy: () => void;
};
type YTWindow = Window & {
  YT?: { Player: new (el: HTMLElement, o: object) => YTPlayer };
  onYouTubeIframeAPIReady?: () => void;
};

/** Rotação automática + músicas escondidas (só tocam por gatilho). */
const tracks: Track[] = [...rotation, ...Object.values(featured)];
const rotationSize = rotation.length;

const thumb = (t: Track) => t.cover ?? `https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`;
const maxVolume = 35;
const fadeOutMs = 700;
const fadeInMs = 1400;
const swapMs = 800;
const fallback: [string, string] = ["rgb(110 84 150)", "rgb(60 40 90)"];

export function MusicCard() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [changing, setChanging] = useState(false);
  // O script do YouTube (~1 MB) só é baixado na primeira intenção de tocar, não no carregamento da página.
  const [armed, setArmed] = useState(false);
  const arm = useCallback(() => setArmed(true), []);
  const [palettes, setPalettes] = useState<Record<string, [string, string]>>({});
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clipStartRef = useRef(0);
  const elapsedRef = useRef(0);
  const indexRef = useRef(0);
  const playRef = useRef<(i: number) => void>(() => {});
  const readyRef = useRef(false);
  const currentVolumeRef = useRef(maxVolume);
  const rotationRef = useRef(0);
  const failedRef = useRef(new Set<number>());
  const startedRef = useRef(false);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const swapRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef(false);

  const track = tracks[index];
  const [c1, c2] = palettes[track.id] ?? fallback;

  // Só a capa da vez ganha a paleta no carregamento; as demais (e suas imagens) só depois da primeira interação.
  useEffect(() => {
    (armed ? tracks : tracks.slice(0, 1)).forEach(t => {
      extractPalette(thumb(t)).then(p => setPalettes(prev => ({ ...prev, [t.id]: p }))).catch(() => {});
    });
  }, [armed]);

  const nextIndex = (from: number) => {
    // Depois de uma música escondida, a rotação continua de onde estava.
    const base = from < rotationSize ? from : rotationRef.current;
    for (let step = 1; step <= rotationSize; step++) {
      const i = (base + step) % rotationSize;
      if (!failedRef.current.has(i)) return i;
    }
    return base;
  };

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const schedule = (ms: number) => {
    clearTimer();
    clipStartRef.current = Date.now();
    timerRef.current = setTimeout(() => playRef.current(nextIndex(indexRef.current)), ms);
  };

  const fadeTo = (target: number, ms: number) => {
    const player = playerRef.current;
    if (fadeRef.current) clearInterval(fadeRef.current);
    if (!player) return;
    const from = currentVolumeRef.current;
    const t0 = Date.now();
    fadeRef.current = setInterval(() => {
      const k = Math.min(1, (Date.now() - t0) / ms);
      currentVolumeRef.current = from + (target - from) * k;
      player.setVolume(Math.round(currentVolumeRef.current));
      if (k >= 1 && fadeRef.current) { clearInterval(fadeRef.current); fadeRef.current = null; }
    }, 40);
  };

  playRef.current = (i: number) => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    clearTimer();
    if (swapRef.current) clearTimeout(swapRef.current);
    const load = () => {
      indexRef.current = i;
      if (i < rotationSize) rotationRef.current = i;
      elapsedRef.current = 0;
      setIndex(i);
      currentVolumeRef.current = 0;
      player.setVolume(0);
      player.loadVideoById({ videoId: tracks[i].id, startSeconds: tracks[i].start });
      setPlaying(true);
      setChanging(false);
      fadeTo(maxVolume, fadeInMs);
      schedule(clipSeconds * 1000 - fadeOutMs);
    };
    if (!startedRef.current) {
      startedRef.current = true;
      load();
      return;
    }
    // Troca: baixa o volume, o disco recolhe, entra a nova capa e o disco sai de novo.
    setChanging(true);
    fadeTo(0, fadeOutMs);
    swapRef.current = setTimeout(load, swapMs);
  };

  useEffect(() => {
    if (!armed) return;
    const w = window as YTWindow;
    let cancelled = false;
    const create = () => {
      if (cancelled || !hostRef.current || !w.YT) return;
      const el = document.createElement("div");
      hostRef.current.appendChild(el);
      playerRef.current = new w.YT.Player(el, {
        width: 200,
        height: 200,
        playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: () => {
            readyRef.current = true;
            if (pendingRef.current) { pendingRef.current = false; playRef.current(indexRef.current); }
          },
          // Vídeo indisponível ou sem embed: pula para a próxima.
          onError: (e: { data: number }) => {
            console.warn("YouTube error", e.data, tracks[indexRef.current].id);
            // Vídeo que não pode ser incorporado: marca como falho e passa para a próxima música que funcione.
            failedRef.current.add(indexRef.current);
            if ([...failedRef.current].filter(i => i < rotationSize).length >= rotationSize) { setPlaying(false); return; }
            playRef.current(nextIndex(indexRef.current));
          },
        },
      });
    };
    if (w.YT?.Player) create();
    else {
      const prev = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => { prev?.(); create(); };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }
    return () => {
      cancelled = true;
      clearTimer();
      if (fadeRef.current) clearInterval(fadeRef.current);
      if (swapRef.current) clearTimeout(swapRef.current);
      readyRef.current = false;
      try { playerRef.current?.destroy?.(); } catch {}
      playerRef.current = null;
    };
  }, [armed]);

  useEffect(() => setNowPlaying({ id: track.id, playing }), [track.id, playing]);
  useEffect(() => () => setNowPlaying({ id: null, playing: false }), []);

  useEffect(() => onPlayRequest(videoId => {
    setArmed(true);
    const i = tracks.findIndex(t => t.id === videoId);
    if (i < 0) return;
    if (!readyRef.current) {
      // Player ainda carregando: toca assim que ficar pronto.
      indexRef.current = i;
      setIndex(i);
      pendingRef.current = true;
      setPlaying(true);
      return;
    }
    playRef.current(i);
  }), []);

  const toggle = useCallback(() => {
    setArmed(true);
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      // Player ainda carregando: toca assim que ficar pronto.
      pendingRef.current = !pendingRef.current;
      setPlaying(pendingRef.current);
      return;
    }
    if (!playing && elapsedRef.current === 0) return playRef.current(indexRef.current);
    if (playing) {
      elapsedRef.current += Date.now() - clipStartRef.current;
      clearTimer();
      player.pauseVideo();
      setPlaying(false);
    } else {
      player.playVideo();
      setPlaying(true);
      schedule(Math.max(0, clipSeconds * 1000 - fadeOutMs - elapsedRef.current));
    }
  }, [playing]);

  const next = () => {
    setArmed(true);
    const i = nextIndex(indexRef.current);
    if (!readyRef.current) {
      // Player ainda carregando: só troca a faixa e toca quando ficar pronto.
      indexRef.current = i;
      setIndex(i);
      pendingRef.current = true;
      setPlaying(true);
      return;
    }
    playRef.current(i);
  };

  return (
    <div
      onPointerEnter={arm}
      onFocusCapture={arm}
      className={`${styles.root} ${playing ? styles.playing : ""} ${changing ? styles.changing : ""}`}
      style={{ "--c1": c1, "--c2": c2 } as React.CSSProperties}
    >
      {/* LED atrás do card: as cores da capa vazam para fora, em onda lenta. */}
      <div className={styles.led} aria-hidden="true"><span className={styles.blobA} /><span className={styles.blobB} /></div>
      <div className={styles.card}>
      <div className={styles.glow} aria-hidden="true"><span className={styles.blobA} /><span className={styles.blobB} /></div>
      <div className={styles.host} ref={hostRef} aria-hidden="true" />
      <div className={styles.coverWrap}>
        <div className={styles.vinyl} aria-hidden="true" />
        <button type="button" className={styles.coverButton} onClick={toggle} aria-pressed={playing} aria-label={`${playing ? "Pausar" : "Tocar trecho de"} ${track.title}`}>
          <span className={styles.cover}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={track.id} src={thumb(track)} alt="" />
            <span className={styles.state} aria-hidden="true">{playing ? <FiPause size={18} /> : <FiPlay size={18} />}</span>
          </span>
        </button>
      </div>
      <div className={styles.info}>
        <div className={styles.actions}>
          <button type="button" className={styles.iconButton} onClick={next} aria-label="Próxima música"><FiSkipForward size={15} aria-hidden="true" /></button>
        </div>
        <div className={styles.text} key={track.id}>
          <p className={styles.title}>{track.title}</p>
          <p className={styles.artist}>{track.artist}</p>
        </div>
      </div>
      <span
        key={`${index}`}
        className={styles.progress}
        style={{ animationDuration: `${clipSeconds}s`, animationPlayState: playing ? "running" : "paused" }}
        aria-hidden="true"
      />
      </div>
    </div>
  );
}
