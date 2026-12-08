"use client";

import Image from "next/image";
import Link from "next/link";
import { PostCard, type PostCardData } from "@/components/PostCard";
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { BookCard } from "@/components/BookCard";
import { socialLinks, timeline } from "./_data/profile";
import { books } from "./_data/books";
import portrait from "@/public/myself.jpg";
import styles from "./Home.module.css";

export type HomePost = PostCardData;
type HomeProps = { postsListData: HomePost[] };
const socialIcons = [FiGithub, FiLinkedin, FiInstagram, FiYoutube];

export default function Home({ postsListData }: HomeProps) {
  return (
    <main className={styles.page} id="inicio">
      <section className={styles.intro} aria-labelledby="intro-title">
        <div className={styles.introTop}>
          <Image src={portrait} alt="Ivan Freire" width={64} height={64} priority className={styles.avatar} />
          <div className={styles.identity}>
            <h1 id="intro-title">Ivan Freire</h1>
            <p className={styles.subtitle} data-typography-subtitle>Entre diversas contradições, curiosidades e enquadramentos</p>
          </div>
        </div>
        <div className={styles.bio}>
          <p>Brasileiro, Paulista e Santa Cecílier (e isso já diz muito). Amo construir coisas novas, resolver problemas reais e, principalmente, aprender. Hoje, como CTO da BRIO, ajudo a transformar a forma como crianças aprendem.</p>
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

      <section id="artigos" className={styles.section} aria-labelledby="artigos-title">
        <div className={styles.sectionHeading}>
          <div><h2 id="artigos-title">Escritos</h2><p>Ideias, descobertas e algumas reflexões.</p></div>
          <Link href="/artigos" className={styles.more} aria-label="Mais artigos: abrir todos os escritos">Mais</Link>
        </div>
        <div className={styles.postsGrid}>
          {postsListData.slice(0, 3).map((post, index) => (
            <PostCard key={post._id} post={post} index={index} />
          ))}
        {postsListData.length === 0 && <p className={styles.empty}>Novos textos em breve.</p>}
        </div>
      </section>

      <section id="livros" className={styles.section} aria-labelledby="livros-title">
        <div className={styles.sectionHeading}>
          <div><h2 id="livros-title">Biblioteca</h2><p>Livros que me acompanham e deixam alguma coisa.</p></div>
          <Link href="/livros" className={styles.more} aria-label="Mais livros: abrir a biblioteca completa">Mais</Link>
        </div>
        <div className={styles.booksGrid}>
          {books.slice(0, 6).map(book => <BookCard key={book.id} book={book} />)}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Feito com curiosidade, por Ivan Freire.</span>
      </footer>
    </main>
  );
}
