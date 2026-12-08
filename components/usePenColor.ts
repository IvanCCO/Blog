"use client";

import { useCallback, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import { penColors } from "@/app/_data/palette";

/**
 * Sorteia uma cor de destaque a cada hover/foco (sem repetir a anterior).
 * Use `data-pen` no elemento interativo e a classe `pen-underline` no texto.
 */
export function usePenColor() {
  const [color, setColor] = useState(penColors[0]);
  const last = useRef(penColors[0]);

  const pick = useCallback(() => {
    const options = penColors.filter(c => c !== last.current);
    const next = options[Math.floor(Math.random() * options.length)];
    last.current = next;
    setColor(next);
  }, []);

  return {
    pick,
    handlers: {
      // Um sorteio por hover: o foco causado pelo clique não troca a cor no meio do hover.
      onPointerEnter: (e: PointerEvent) => { if (e.pointerType === "mouse") pick(); },
      onFocus: (e: FocusEvent<HTMLElement>) => {
        if (e.currentTarget.matches(":focus-visible") && !e.currentTarget.matches(":hover")) pick();
      },
    },
    style: { "--pen": color } as CSSProperties,
  };
}
