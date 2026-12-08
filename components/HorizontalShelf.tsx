"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import styles from "./HorizontalShelf.module.css";

type Props = {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function HorizontalShelf({ id, title, description, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => setEdges({
      start: element.scrollLeft <= 4,
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 4,
    });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    for (const child of Array.from(element.children)) observer.observe(child);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: number, keyboard: boolean) => {
    const element = track.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = element.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({
      left: direction * ((first?.offsetWidth ?? element.clientWidth) + gap),
      behavior: reducedMotion || keyboard ? "auto" : "smooth",
    });
  };

  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.heading}>
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{description}</p>
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label={`Voltar em ${title}`} aria-controls={`${id}-shelf`} disabled={edges.start} onClick={event => move(-1, event.detail === 0)}>
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label={`Avançar em ${title}`} aria-controls={`${id}-shelf`} disabled={edges.end} onClick={event => move(1, event.detail === 0)}>
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={track} id={`${id}-shelf`} className={styles.track} tabIndex={0} role="region" aria-label={`${title}: lista com rolagem horizontal`}>
        {children}
      </div>
    </section>
  );
}
