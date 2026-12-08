"use client";

import Image from "next/image";
import { useEffect, useId, useState, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import { Popover, PopoverBody, PopoverContent, PopoverTrigger, Portal } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import styles from "./hover-preview.module.css";

export type LinkPreviewData = {
  title: string;
  description: string;
  image?: string;
  icon?: string;
  color?: string;
  /** Vídeo do YouTube que toca (mudo) dentro do preview, enquanto ele está aberto. */
  video?: { id: string; start?: number };
};

type HoverPreviewLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  preview: LinkPreviewData;
  /** `accent`: sempre colorido. `ghost`: texto comum até o hover, como os links de ação da bio. */
  variant?: "accent" | "ghost";
};

export function HoverPreviewLink({ href, preview, variant = "accent", children, className, style, ...props }: HoverPreviewLinkProps) {
  const reducedMotion = useReducedMotion();
  const previewId = useId();
  const [failedImage, setFailedImage] = useState<string>();
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [isOpen]);

  return (
    <Popover
      id={previewId}
      isOpen={isOpen}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      trigger="hover"
      placement="top"
      gutter={10}
      openDelay={250}
      closeDelay={150}
      isLazy
      autoFocus={false}
      returnFocusOnClose={false}
      preventOverflow
    >
      <PopoverTrigger>
        <a
          {...props}
          href={href}
          aria-describedby={[props["aria-describedby"], `popover-content-${previewId}`].filter(Boolean).join(" ")}
          rel={props.rel ?? (props.target === "_blank" ? "noopener noreferrer" : undefined)}
          className={[styles.link, variant === "ghost" && styles.ghost, className].filter(Boolean).join(" ")}
          style={{ "--link-accent": preview.color ?? "var(--chakra-colors-text-link)", ...style } as CSSProperties}
        >
          {preview.icon && <Image className={styles.icon} src={preview.icon} width={19} height={19} alt="" />}
          <span className={styles.label}>{children}</span>
        </a>
      </PopoverTrigger>
      <Portal>
        <PopoverContent
          className={styles.card}
          width="min(300px, calc(100vw - 32px))"
          bg="#211d29"
          borderColor="#ffffff18"
          borderRadius="8px"
          overflow="hidden"
          boxShadow="0 12px 32px #00000040"
          _focus={{ boxShadow: "0 12px 32px #00000040" }}
          motionProps={{
            variants: {
              enter: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.15, ease: "easeOut" } },
              exit: { opacity: 0, y: reducedMotion ? 0 : 4, transition: { duration: reducedMotion ? 0 : 0.1 } },
            },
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
          ) : preview.image && failedImage !== preview.image && (
            <div className={styles.image}>
              <Image
                src={preview.image}
                alt=""
                fill
                sizes="300px"
                onError={() => setFailedImage(preview.image)}
              />
            </div>
          )}
          <PopoverBody padding="16px">
            <span className={styles.title}>{preview.title}</span>
            <p className={styles.description}>{preview.description}</p>
          </PopoverBody>
        </PopoverContent>
      </Portal>
    </Popover>
  );
}
