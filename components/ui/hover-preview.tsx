"use client";

import Image from "next/image";
import { useId, useState, type ComponentPropsWithoutRef } from "react";
import { Popover, PopoverBody, PopoverContent, PopoverTrigger, Portal } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import styles from "./hover-preview.module.css";

export type LinkPreviewData = {
  title: string;
  description: string;
  image?: string;
};

type HoverPreviewLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  preview: LinkPreviewData;
};

export function HoverPreviewLink({ href, preview, children, className, ...props }: HoverPreviewLinkProps) {
  const reducedMotion = useReducedMotion();
  const previewId = useId();
  const [failedImage, setFailedImage] = useState<string>();
  const domain = /^https?:\/\//.test(href) ? new URL(href).hostname.replace(/^www\./, "") : href;

  return (
    <Popover
      id={previewId}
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
          className={[styles.link, className].filter(Boolean).join(" ")}
        >
          {children}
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
          {preview.image && failedImage !== preview.image && (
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
            <span className={styles.domain}>{domain}</span>
          </PopoverBody>
        </PopoverContent>
      </Portal>
    </Popover>
  );
}
