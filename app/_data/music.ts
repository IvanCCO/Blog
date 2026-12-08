export type Track = {
  /** ID do vídeo no YouTube. */
  id: string;
  title: string;
  artist: string;
  /** Segundo em que o trecho começa. */
  start: number;
  /** Capa do álbum (arquivo em /public/music). Sem ela, usa o frame do vídeo. */
  cover?: string;
};

/** Duração de cada trecho, em segundos. */
export const clipSeconds = 30;

// Ajuste `start` para o trecho que você quer tocar de cada música.
export const tracks: Track[] = [
  { id: "5WoFgNxsgtk", title: "Coragem", artist: "SANT", start: 42, cover: "/music/5WoFgNxsgtk.webp" },
  { id: "EEAXwK1luWo", title: "Titãs (Gigantes)", artist: "BK'", start: 85, cover: "/music/EEAXwK1luWo.webp" },
  { id: "wccRif2DaGs", title: "Vienna", artist: "Billy Joel", start: 16, cover: "/music/wccRif2DaGs.webp" },
  { id: "ZYKJZBGIqnM", title: "Aquela Fé", artist: "Don L", start: 93, cover: "/music/ZYKJZBGIqnM.webp" },
];

/**
 * Músicas "escondidas": só tocam quando alguém clica no gatilho correspondente (ex.: "Brasileiro" na bio).
 * Não entram na rotação automática. Ajuste `start` para o trecho desejado.
 */
export const featured = {
  brasil: { id: "HUcJv1-oFEg", title: "Malandro é Malandro e Mané é Mané", artist: "Bezerra da Silva", start: 20, cover: "/music/HUcJv1-oFEg.webp" },
  paulista: { id: "ESYs8QxG6ao", title: "Levanta e anda", artist: "Emicida", start: 54, cover: "/music/ESYs8QxG6ao.webp" },
  santaCecilia: { id: "P-lxOj0XpEE", title: "Oceano", artist: "Djavan", start: 65, cover: "/music/P-lxOj0XpEE.webp" },
  nome: { id: "W3fEUlr6XTo", title: "Antes dos Gigantes Chegarem", artist: "BK'", start: 140, cover: "/music/W3fEUlr6XTo.webp" },
} satisfies Record<string, Track>;
