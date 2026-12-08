export type Track = {
  /** ID do vídeo no YouTube. */
  id: string;
  title: string;
  artist: string;
  /** Segundo em que o trecho começa. */
  start: number;
};

/** Duração de cada trecho, em segundos. */
export const clipSeconds = 30;

// Ajuste `start` para o trecho que você quer tocar de cada música.
export const tracks: Track[] = [
  { id: "5WoFgNxsgtk", title: "Coragem", artist: "SANT", start: 42 },
  { id: "EEAXwK1luWo", title: "Titãs (Gigantes)", artist: "BK'", start: 60 },
  { id: "wccRif2DaGs", title: "Vienna", artist: "Billy Joel", start: 55 },
  // TODO: ajustar `start` para o trecho "…saudade daquele muleke zika devoto da santa ignorância".
  { id: "ZYKJZBGIqnM", title: "Aquela Fé", artist: "Don L", start: 0 },
];
