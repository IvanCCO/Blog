"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Home, { type HomePost } from "./home-context";
import { VariantContext } from "./prototype-link";
import "./picker.css";

const names = ["Marca-texto", "Emblemas", "Recortes"];

export function PrototypeHarness({ posts }: { posts: HomePost[] }) {
  const [current, setCurrent] = useState(0);
  const [replay, setReplay] = useState(0);
  const picker = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback((index: number) => {
    setCurrent(index);
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(index + 1));
    window.history.replaceState(null, "", url);
  }, []);

  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get("v"));
    // Restore the shareable prototype selection once the browser URL is available.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    select(requested >= 1 && requested <= names.length ? requested - 1 : 0);
  }, [select]);

  useLayoutEffect(() => {
    const moveHighlight = () => {
      const item = items.current[current];
      if (!item || !highlight.current) return;
      highlight.current.style.width = `${item.offsetWidth}px`;
      highlight.current.style.transform = `translateX(${item.offsetLeft}px)`;
    };
    moveHighlight();
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => picker.current?.setAttribute("data-ready", ""));
    });
    let second = 0;
    window.addEventListener("resize", moveHighlight);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      window.removeEventListener("resize", moveHighlight);
    };
  }, [current]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.closest("input, textarea, select") || target.isContentEditable)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const number = Number(event.key);
      if (number >= 1 && number <= names.length) select(number - 1);
      else if (event.key === "ArrowRight") { event.preventDefault(); select((current + 1) % names.length); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); select((current - 1 + names.length) % names.length); }
      else if (event.key.toLowerCase() === "r") setReplay(value => value + 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [current, select]);

  return (
    <>
      <VariantContext.Provider value={current}>
        <Home key={`${current}-${replay}`} postsListData={posts} />
      </VariantContext.Provider>
      <nav ref={picker} className="proto-picker" aria-label="Prototype variants">
        <span ref={highlight} className="proto-picker-highlight" aria-hidden="true" />
        {names.map((name, index) => (
          <button
            key={name}
            ref={node => { items.current[index] = node; }}
            className="proto-picker-item"
            data-active={current === index ? "" : undefined}
            aria-current={current === index ? "true" : undefined}
            onClick={() => select(index)}
          >{name}</button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button className="proto-picker-item proto-picker-replay" aria-label="Replay animation (R)" onClick={() => setReplay(value => value + 1)}>↻</button>
      </nav>
    </>
  );
}
