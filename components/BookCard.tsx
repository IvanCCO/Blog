"use client";

import Image from "next/image";
import { useState } from "react";
import type { Book } from "@/app/_data/books";
import styles from "./BookCard.module.css";

export function BookCard({ book }: { book: Book }) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const content = (
    <>
      <div className={styles.cover}>
        {book.imageUrl && failedImage !== book.imageUrl ? (
          <Image src={book.imageUrl} alt={`Capa de ${book.title}`} fill sizes="(max-width: 600px) 96px, 112px" unoptimized style={{ objectFit: "contain", objectPosition: "left bottom" }} onError={() => setFailedImage(book.imageUrl)} />
        ) : <span className={styles.fallback}>{book.title}</span>}
      </div>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </>
  );

  return book.href ? (
    <a href={book.href} target="_blank" rel="noopener noreferrer sponsored" className={styles.card} aria-label={`${book.title}, de ${book.author} — ver na Amazon (nova aba)`}>
      {content}
    </a>
  ) : <div className={styles.card}>{content}</div>;
}
