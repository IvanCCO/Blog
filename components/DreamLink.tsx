import Link from "next/link";
import type { SVGProps } from "react";
import styles from "./DreamLink.module.css";

function Globe({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const land = (
    <>
      <path d="M6.2 6.1c1.6-1.5 3.9-1.8 5-.8 1 .9.3 2.2-.8 2.6-1 .4-.9 1.4-1.8 2.1-1.1.8-2.9-.1-3.1-1.6-.1-.9.1-1.7.7-2.3Z" fill="#5fcf80" />
      <path d="M13.2 12.4c1.5-.9 3.8-.4 4.6 1 .7 1.2-.2 2.3-1 3.3-.7.9-.6 2.2-1.7 2.6-1.3.5-2.3-.9-2.4-2.1-.1-1.8-.9-3.4.5-4.8Z" fill="#4fbf72" />
      <path d="M16.4 4.9c1 .1 2.3 1 2.1 1.9-.2.8-1.3.9-2 .5-.8-.5-1.1-2.3-.1-2.4Z" fill="#5fcf80" />
    </>
  );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" {...props}>
      <defs>
        <radialGradient id="globe-sea" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#7cc4ff" />
          <stop offset=".55" stopColor="#2f7be0" />
          <stop offset="1" stopColor="#1b4fb0" />
        </radialGradient>
        <radialGradient id="globe-shade" cx="50%" cy="50%" r="50%">
          <stop offset=".6" stopColor="#0a1a4a" stopOpacity="0" />
          <stop offset="1" stopColor="#0a1a4a" stopOpacity=".45" />
        </radialGradient>
        <clipPath id="globe-clip"><circle cx="12" cy="12" r="11" /></clipPath>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#globe-sea)" />
      {/* Os continentes deslizam dentro da esfera: o mundo gira no lugar. */}
      <g clipPath="url(#globe-clip)">
        <g className={styles.land}>
          {land}
          <g transform="translate(24 0)">{land}</g>
        </g>
      </g>
      <circle cx="12" cy="12" r="11" fill="url(#globe-shade)" />
      <ellipse cx="8.2" cy="7.6" rx="3.2" ry="1.7" fill="#fff" opacity=".28" transform="rotate(-28 8.2 7.6)" />
    </svg>
  );
}

/** Pílula-link: letras em arco-íris no hover e o mundo girando no lugar. */
export function DreamLink({ href, children }: { href: string; children: string }) {
  const words = children.split(" ");
  let letterIndex = 0;

  return (
    <Link href={href} prefetch={false} className={styles.link} aria-label={children}>
      <Globe className={styles.globe} size={20} />
      <span className={styles.text} aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {[...word].map(char => (
              <span key={letterIndex} className={styles.letter} style={{ ["--i" as string]: letterIndex++ }}>{char}</span>
            ))}
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Link>
  );
}
