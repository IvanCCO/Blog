import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import type { ReactNode } from "react";
import styles from "./CollectionPage.module.css";

type Props = {
  title: string;
  backHref: string;
  variant: "books" | "posts";
  children: ReactNode;
};

export function CollectionPage({ title, backHref, variant, children }: Props) {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href={backHref} className={styles.back}><FiArrowLeft aria-hidden="true" size={14} />Voltar</Link>
        <h1>{title}</h1>
      </header>
      <section aria-label={title} className={variant === "books" ? styles.booksGrid : styles.postGroups}>
        {children}
      </section>
    </main>
  );
}
