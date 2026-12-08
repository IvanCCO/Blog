"use client";

import { useSyncExternalStore } from "react";

/** Barramento mínimo entre o MusicCard e qualquer gatilho da página (ex.: ActionLink). */
const PLAY_EVENT = "music:play";

/** Pede para o player tocar um trecho (pelo ID do vídeo). Deve ser chamado a partir de um clique. */
export function playTrack(videoId: string) {
  window.dispatchEvent(new CustomEvent<string>(PLAY_EVENT, { detail: videoId }));
}

export function onPlayRequest(handler: (videoId: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(PLAY_EVENT, listener);
  return () => window.removeEventListener(PLAY_EVENT, listener);
}

type NowPlaying = { id: string | null; playing: boolean };
let now: NowPlaying = { id: null, playing: false };
const listeners = new Set<() => void>();

export function setNowPlaying(next: NowPlaying) {
  if (next.id === now.id && next.playing === now.playing) return;
  now = next;
  listeners.forEach(l => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const server: NowPlaying = { id: null, playing: false };

export function useNowPlaying() {
  return useSyncExternalStore(subscribe, () => now, () => server);
}
