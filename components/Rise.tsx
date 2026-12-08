"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** `load`: anima ao carregar a página (acima da dobra). `view`: anima quando entra na tela. */
  mode?: "load" | "view";
  /** Posição na sequência, para o escalonamento (stagger). */
  index?: number;
  as?: "div" | "li" | "section" | "p";
  className?: string;
  label?: string;
};

/**
 * Entrada suave: só opacity + transform (sem layout shift), ease-out forte, uma vez só.
 * Sem JS ou com "reduzir movimento", o conteúdo aparece direto.
 */
export function Rise({ children, mode = "view", index = 0, as: Tag = "div", className, label }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (mode !== "view") return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -64px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mode]);

  return (
    <Tag
      ref={ref as never}
      className={[mode === "load" ? "rise-load" : "rise-view", className].filter(Boolean).join(" ")}
      aria-label={label}
      style={{ "--i": index } as CSSProperties}
      {...(mode === "view" && visible ? { "data-in": "" } : {})}
    >
      {children}
    </Tag>
  );
}
