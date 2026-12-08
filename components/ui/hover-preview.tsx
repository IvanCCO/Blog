"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { FiGithub } from "react-icons/fi";
import styles from "./hover-preview.module.css";

export type LinkPreviewData = {
  title: string;
  description: string;
  image?: string;
  icon?: string;
  color?: string;
  /** Vídeo do YouTube que toca (mudo) dentro do preview, enquanto ele está aberto. */
  video?: { id: string; start?: number };
  /** Várias imagens lado a lado (mosaico), em vez de uma só. */
  images?: string[];
  /** Só a imagem, sem título nem descrição (a imagem aparece na proporção 4:3, sem corte). */
  imageOnly?: boolean;
  /** Largura ÷ altura da imagem no modo `imageOnly` (padrão 4/3). */
  imageAspect?: number;
};

type HoverPreviewLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  /** Sem `href`, vira um botão: só mostra o preview (hover ou toque). */
  href?: string;
  preview: LinkPreviewData;
  /** `accent`: sempre colorido. `ghost`: texto comum até o hover, como os links de ação da bio. */
  variant?: "accent" | "ghost";
};

const OPEN_DELAY = 250;
const CLOSE_DELAY = 150;
const EXIT_MS = 100;
const GAP = 10;
const MARGIN = 16;

/** Telas sem hover (celular/tablet): o 1º toque abre o preview e o toque no preview abre o link. */
const noHover = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

type Position = { left: number; top: number; width: number; below: boolean };

/**
 * Preview ao passar o mouse (ou focar) no link. Sem Chakra/framer-motion: só React + CSS,
 * para não carregar esse peso nas páginas que não precisam dele.
 */
export function HoverPreviewLink({ href, preview, variant = "accent", children, className, style, ...props }: HoverPreviewLinkProps) {
  const previewId = useId();
  const Tag = href ? "a" : "button";
  const isGithub = !!href && /^https?:\/\/(www\.)?github\.com\//.test(href);
  const contentId = `popover-content-${previewId}`;
  const anchorRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [failedImage, setFailedImage] = useState<string>();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [pos, setPos] = useState<Position | null>(null);

  const clear = () => { if (timer.current) clearTimeout(timer.current); };
  const open = useCallback((delay: number) => {
    clear();
    timer.current = setTimeout(() => { setMounted(true); }, delay);
  }, []);
  const close = useCallback((delay: number) => {
    clear();
    timer.current = setTimeout(() => {
      setShown(false);
      timer.current = setTimeout(() => { setMounted(false); setPos(null); }, EXIT_MS);
    }, delay);
  }, []);

  // Posiciona acima do link (ou abaixo, se não couber), sempre dentro da tela.
  useLayoutEffect(() => {
    if (!mounted) return;
    const anchor = anchorRef.current;
    const card = cardRef.current;
    if (!anchor || !card) return;
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(300, window.innerWidth - MARGIN * 2);
    const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, MARGIN), window.innerWidth - MARGIN - width);
    const below = rect.top - GAP - card.offsetHeight < 8;
    setPos({ left, width, below, top: below ? rect.bottom + GAP : rect.top - GAP - card.offsetHeight });
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const dismiss = () => close(0);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") dismiss(); };
    const onOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (cardRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      dismiss();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [mounted, close]);

  useEffect(() => clear, []);

  return (
    <>
      <Tag
        {...(props as object)}
        ref={anchorRef as never}
        {...(href ? { href } : { type: "button" as const })}
        aria-haspopup="dialog"
        aria-expanded={mounted && shown}
        aria-describedby={[props["aria-describedby"], mounted ? contentId : undefined].filter(Boolean).join(" ") || undefined}
        rel={href ? props.rel ?? (props.target === "_blank" ? "noopener noreferrer" : undefined) : undefined}
        className={[styles.link, variant === "ghost" && styles.ghost, className].filter(Boolean).join(" ")}
        style={{ "--link-accent": preview.color ?? "var(--chakra-colors-text-link)", ...style } as CSSProperties}
        onClick={event => {
          props.onClick?.(event as never);
          // Sem hover: o primeiro toque só mostra o preview; com ele aberto, o toque segue o link.
          if (event.defaultPrevented || !noHover() || (mounted && shown) || !href && mounted) return;
          event.preventDefault();
          open(0);
        }}
        onMouseEnter={() => { if (!noHover()) open(OPEN_DELAY); }}
        onMouseLeave={() => { if (!noHover()) close(CLOSE_DELAY); }}
        onFocus={() => { if (!noHover()) open(0); }}
        onBlur={() => { if (!noHover()) close(0); }}
      >
        {preview.icon && <Image className={styles.icon} src={preview.icon} width={19} height={19} alt="" />}
        <span className={styles.label}>{children}</span>
      </Tag>
      {mounted && createPortal(
        <div
          ref={cardRef}
          id={contentId}
          role="dialog"
          className={`${styles.card} ${shown ? styles.cardShown : ""}`}
          data-below={pos?.below ? "" : undefined}
          style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, width: pos?.width ?? 300, visibility: pos ? "visible" : "hidden" }}
          onMouseEnter={() => { if (!noHover()) open(0); }}
          onMouseLeave={() => { if (!noHover()) close(CLOSE_DELAY); }}
          onClick={() => {
            // O preview inteiro é clicável: leva para o mesmo destino do link.
            if (!href) return;
            if (props.target === "_blank") window.open(href, "_blank", "noopener,noreferrer");
            else window.location.assign(href);
          }}
        >
          {preview.video ? (
            <div className={styles.image}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.thumb} src={`https://i.ytimg.com/vi/${preview.video.id}/hqdefault.jpg`} alt="" />
              <iframe
                className={styles.video}
                title={preview.title}
                src={`https://www.youtube.com/embed/${preview.video.id}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&start=${preview.video.start ?? 0}`}
                allow="autoplay; encrypted-media"
                tabIndex={-1}
              />
            </div>
          ) : preview.images?.length ? (
            <div className={`${styles.image} ${styles.mosaic}`} style={{ gridTemplateColumns: `repeat(${preview.images.length}, 1fr)` }}>
              {preview.images.map(src => (
                <div key={src} className={styles.tile}><Image src={src} alt="" fill sizes="120px" /></div>
              ))}
            </div>
          ) : preview.image && failedImage !== preview.image && (
            <div className={`${styles.image} ${preview.imageOnly ? styles.imageOnly : ""}`} style={preview.imageOnly && preview.imageAspect ? { aspectRatio: preview.imageAspect } : undefined}>
              <Image
                src={preview.image}
                alt=""
                fill
                sizes="300px"
                onError={() => setFailedImage(preview.image)}
              />
            </div>
          )}
          {/* Nos vídeos o próprio player basta: sem título nem descrição. */}
          {!preview.video && !preview.imageOnly && !preview.images?.length && (
            <div className={styles.body}>
              <span className={styles.title}>{isGithub && <FiGithub className={styles.titleIcon} aria-hidden="true" />}{preview.title}</span>
              <p className={styles.description}>{preview.description}</p>
            </div>
          )}
        </div>,
        document.body,
      )}
    </>
  );
}
