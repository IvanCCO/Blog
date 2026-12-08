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

/**
 * Músicas "escondidas": só tocam quando alguém clica no gatilho correspondente (ex.: "Brasileiro" na bio).
 * Não entram na rotação automática. Ajuste `start` para o trecho desejado.
 */
export const featured = {
  brasil: { id: "HUcJv1-oFEg", title: "Malandro é Malandro e Mané é Mané", artist: "Bezerra da Silva", start: 20 },
  paulista: { id: "ESYs8QxG6ao", title: "Levanta e anda", artist: "Emicida", start: 30 },
  santaCecilia: { id: "P-lxOj0XpEE", title: "Oceano", artist: "Djavan", start: 25 },
} satisfies Record<string, Track>;
