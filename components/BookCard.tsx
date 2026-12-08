"use client";

import type { Book } from "@/app/_data/books";
import { BookCover } from "./BookCover";
import styles from "./BookCard.module.css";

export function BookCard({ book, headingLevel = 3, priority = false }: { book: Book; headingLevel?: 2 | 3; priority?: boolean }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const content = (
    <>
      <BookCover title={book.title} imageUrl={book.imageUrl} priority={priority} />
      <Heading>{book.title}</Heading>
      <p>{book.author}</p>
    </>
  );

  return book.href ? (
    <a href={book.href} target="_blank" rel="noopener noreferrer sponsored" className={styles.card} aria-label={`${book.title}, de ${book.author} — ver na Amazon (nova aba)`}>
      {content}
    </a>
  ) : <div className={styles.card}>{content}</div>;
}
