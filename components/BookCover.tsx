"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./BookCover.module.css";

export function BookCover({ title, imageUrl, priority = false }: { title: string; imageUrl: string | null; priority?: boolean }) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  return (
    <div className={styles.book}>
      <div className={styles.front}>
        {imageUrl && failedImage !== imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Capa de ${title}`}
            fill
            sizes="(max-width: 600px) 96px, 112px"
            unoptimized
            priority={priority}
            className={styles.image}
            onError={() => setFailedImage(imageUrl)}
          />
        ) : <span className={styles.fallback}>{title}</span>}
      </div>
    </div>
  );
}
