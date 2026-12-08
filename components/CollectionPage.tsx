import { BackLink } from "./BackLink";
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
        <BackLink href={backHref} />
        <h1>{title}</h1>
      </header>
      <section aria-label={title} className={variant === "books" ? styles.booksGrid : styles.postGroups}>
        {children}
      </section>
    </main>
  );
}
