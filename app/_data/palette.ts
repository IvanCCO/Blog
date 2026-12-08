/** Cores de destaque do projeto (as mesmas dos links da home). Usadas no sublinhado "caneta". */
export const accents = {
  amber: "#e9b977",
  green: "#9dd6bd",
  violet: "#bda8eb",
  rose: "#f0a8ac",
  sky: "#92cddd",
  blue: "#6ea0ff",
} as const;

export const penColors: string[] = Object.values(accents);
