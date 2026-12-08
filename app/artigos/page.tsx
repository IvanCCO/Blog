import type { Metadata } from "next";
import { getPostListData } from "../cache";
import { CollectionPage } from "@/components/CollectionPage";
import { PostCard } from "@/components/PostCard";
import styles from "@/components/CollectionPage.module.css";

export const metadata: Metadata = {
  title: "Anotações — Ivan Freire",
  description: "Textos sobre tecnologia, livros, escolhas e descobertas pelo caminho.",
  alternates: { canonical: "/artigos" },
};

export default async function ArticlesPage() {
  const posts = await getPostListData();
  const postsByYear = new Map<number, typeof posts>();
  for (const post of posts) {
    const year = new Date(post.createdAt).getUTCFullYear();
    const group = postsByYear.get(year) ?? [];
    group.push(post);
    postsByYear.set(year, group);
  }
  const years = [...postsByYear.keys()].sort((a, b) => b - a);
  return (
    <CollectionPage title="Anotações" backHref="/#artigos" variant="posts">
      {years.map(year => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`} className={styles.year}>{year}</h2>
          <div className={styles.postsGrid}>
            {postsByYear.get(year)!.map(({ _id, title, description, tag, createdAt, url, imageUrl, imageAlt }, index) => (
              <PostCard key={_id} index={index} post={{ _id, title, description, tag, createdAt, url, imageUrl, imageAlt }} />
            ))}
          </div>
        </section>
      ))}
      {posts.length === 0 && <p>Novos textos em breve.</p>}
    </CollectionPage>
  );
}
