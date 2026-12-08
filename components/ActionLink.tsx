"use client";

import type { CSSProperties, ReactNode } from "react";
import styles from "./ActionLink.module.css";

type ActionLinkProps = {
  /** O que acontece no clique: tocar uma música, abrir algo, disparar um efeito… */
  onAction: () => void;
  /** Cor de destaque do hover (e do estado ativo). */
  accent: string;
  /** Mantém o destaque ligado enquanto a ação está em andamento (ex.: música tocando). */
  active?: boolean;
  /** Elemento depois do texto (ícone/bandeira). Não recebe o sublinhado. */
  icon?: ReactNode;
  title?: string;
  children: ReactNode;
};

/**
 * Irmão "ghost" do link: parece texto corrido em repouso e, no hover, ganha a cor e o sublinhado
 * "caneta" do link normal — mas é um botão, porque dispara uma ação em vez de navegar.
 */
export function ActionLink({ onAction, accent, active = false, icon, title, children }: ActionLinkProps) {
  return (
    <button
      type="button"
      className={styles.action}
      data-pen
      {...(active ? { "data-active": "" } : {})}
      aria-pressed={active}
      title={title}
      style={{ "--pen": accent } as CSSProperties}
      onClick={onAction}
    >
      <span className="pen-underline">{children}</span>
      {icon}
    </button>
  );
}
