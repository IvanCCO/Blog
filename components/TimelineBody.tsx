import type { TimelineYear } from "@/app/_data/profile";
import { HoverPreviewLink } from "@/components/ui/hover-preview";
import styles from "./TimelineBody.module.css";

/** Ano e texto (com links de pré-visualização) de uma linha da timeline: os dois filhos da grade `ano | texto`. */
export function TimelineBody({ entry }: { entry: TimelineYear }) {
  return (
    <>
      <time className={styles.year} dateTime={entry.year}>{entry.year}</time>
      <div className={styles.timelineText}>
        {entry.paragraphs.map((parts, index) => (
          <p key={index}>
            {parts.map((part, partIndex) => part.preview ? (
              <HoverPreviewLink key={partIndex} variant="ghost" href={part.href} preview={part.preview} {...(part.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{part.text}</HoverPreviewLink>
            ) : part.href ? (
              <a key={partIndex} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>
            ) : part.text)}
          </p>
        ))}
      </div>
    </>
  );
}
