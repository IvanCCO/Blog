"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/.contentlayer/generated";
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { HorizontalShelf } from "@/components/HorizontalShelf";
import { books, socialLinks, timeline } from "./_data/profile";
import portrait from "@/public/myself.jpg";
import styles from "./Home.module.css";

export type HomePost = Pick<Post, "_id" | "title" | "description" | "tag" | "createdAt" | "url" | "imageUrl" | "imageAlt">;
type HomeProps = { postsListData: HomePost[] };
const socialIcons = [FiGithub, FiLinkedin, FiInstagram, FiYoutube];

function PostCover({ post, index }: { post: HomePost; index: number }) {
  const [failed, setFailed] = useState(false);
  const localImage = post.imageUrl.startsWith("/internal_posts/");
  return (
    <div className={styles.postCover}>
      {localImage && !failed ? (
        <Image src={post.imageUrl} alt={post.imageAlt || ""} fill sizes="220px" style={{ objectFit: "cover" }} onError={() => setFailed(true)} />
      ) : (
        <div className={styles.postPlaceholder} aria-hidden="true">
          <span>{post.tag}</span>
          <span className={styles.postNumber}>{String(index + 1).padStart(2, "0")}</span>
        </div>
      )}
    </div>
  );
}

function BookCover({ title, cover }: { title: string; cover: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.bookCover}>
      {failed ? <span className={styles.bookFallback}>{title}</span> : (
        <Image src={`https://m.media-amazon.com/images/I/${cover}`} alt={`Capa de ${title}`} fill sizes="128px" unoptimized style={{ objectFit: "contain", objectPosition: "left bottom" }} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function Home({ postsListData }: HomeProps) {
  return (
    <main className={styles.page} id="inicio">
      <section className={styles.intro} aria-labelledby="intro-title">
        <div className={styles.introTop}>
          <Image src={portrait} alt="Ivan Freire" width={64} height={64} priority className={styles.avatar} />
          <div className={styles.identity}>
            <h1 id="intro-title">Ivan Freire</h1>
            <p className={styles.subtitle} data-typography-subtitle>Entre diversas contradições, curiosidade, enquadramentos e felicidade</p>
          </div>
        </div>
        <div className={styles.bio}>
          <p>Gosto de construir coisas, entender como elas funcionam e compartilhar o que aprendo pelo caminho. Trabalho com desenvolvimento backend e transformo algumas das minhas ideias em projetos próprios.</p>
          <p>Este é meu cantinho na internet. Aqui escrevo sobre tecnologia, livros e escolhas — e sobre as experiências que vão mudando meu jeito de ver o mundo.</p>
        </div>
        <div className={styles.socials} aria-label="Redes sociais">
          {socialLinks.map((social, index) => {
            const Icon = socialIcons[index];
            return (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} (abre em nova aba)`}>
                {Icon ? <Icon size={15} aria-hidden="true" /> : <span aria-hidden="true">𝕏</span>}
                <span>{social.name}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className={styles.journey} id="trajetoria" aria-labelledby="journey-title">
        <h2 id="journey-title">Pelo caminho</h2>
        <ol className={styles.timeline}>
          {timeline.map((entry) => (
            <li key={`${entry.year}-${entry.title}`}>
              <span className={styles.timelineDot} aria-hidden="true" />
              <span className={styles.year}>{entry.year}</span>
              <div>
                <h3><a href={entry.href} target="_blank" rel="noopener noreferrer">{entry.title}<FiArrowUpRight size={13} aria-label="Abre em nova aba" /></a></h3>
                <p className={styles.role}>{entry.role}</p>
                <p className={styles.timelineDescription}>{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <HorizontalShelf id="artigos" title="Escritos" description="Ideias, descobertas e algumas reflexões.">
        {postsListData.map((post, index) => (
          <Link href={post.url} key={post._id} className={styles.postCard}>
            <PostCover post={post} index={index} />
            <h3>{post.title}</h3>
            <p data-typography-subtitle>{post.description}</p>
          </Link>
        ))}
        {postsListData.length === 0 && <p className={styles.empty}>Novos textos em breve.</p>}
      </HorizontalShelf>

      <HorizontalShelf id="livros" title="Na estante" description="Livros que me acompanham e deixam alguma coisa.">
        {books.map(book => (
          <a key={book.title} href={book.href} target="_blank" rel="noopener noreferrer sponsored" className={styles.bookCard} aria-label={`${book.title}, de ${book.author} — ver na Amazon (nova aba)`}>
            <BookCover title={book.title} cover={book.cover} />
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </a>
        ))}
      </HorizontalShelf>

      <footer className={styles.footer}>
        <span>Feito com curiosidade, por Ivan Freire.</span>
      </footer>
    </main>
  );
}
