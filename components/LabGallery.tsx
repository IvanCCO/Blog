import Image from "next/image";
import Link from "next/link";
import type { LabItem } from "@/app/_data/lab";
import styles from "./LabGallery.module.css";

export function LabGallery({ items }: { items: LabItem[] }) {
  return (
    <ul className={styles.gallery}>
      {items.map((item) => {
        const external = item.href?.startsWith("https://") || item.href?.startsWith("http://");
        const showCaption = item.showCaption !== false;
        const content = (
          <figure className={`${styles.card} ${showCaption ? "" : styles.photo} ${item.phoneFrame ? styles.phoneCard : ""}`}>
            <Image
              src={item.image}
              alt={item.alt}
              unoptimized
              sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1168px) calc((100vw - 68px) / 2), 550px"
              className={`${styles.image} ${item.phoneFrame ? styles.phoneImage : ""}`}
            />
            {showCaption && (
              <figcaption className={styles.caption}>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.description}>{item.description}</span>
              </figcaption>
            )}
          </figure>
        );

        return (
          <li key={item.id}>
            {item.href ? (
              <Link
                href={item.href}
                className={styles.link}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={`${item.title}: ${item.description}${external ? " (abre em nova aba)" : ""}`}
              >
                {content}
              </Link>
            ) : content}
          </li>
        );
      })}
    </ul>
  );
}
