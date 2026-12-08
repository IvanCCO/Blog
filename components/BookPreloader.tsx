"use client";

import { useEffect } from "react";

/** Depois do carregamento inicial, baixa as capas restantes em segundo plano (poucas por vez). */
export function BookPreloader({ urls, concurrency = 3 }: { urls: string[]; concurrency?: number }) {
  useEffect(() => {
    let cancelled = false;
    let next = 0;
    const loadNext = () => {
      if (cancelled || next >= urls.length) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = img.onerror = loadNext;
      img.src = urls[next++];
    };
    const start = () => { for (let i = 0; i < concurrency; i++) loadNext(); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { cancelled = true; window.removeEventListener("load", start); };
  }, [urls, concurrency]);
  return null;
}
