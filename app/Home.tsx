"use client";

import Image from "next/image";
import Link from "next/link";
import { PostCard, type PostCardData } from "@/components/PostCard";
import { FiGithub, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { BookCard } from "@/components/BookCard";
import { brioLink, cutPhotos, socialLinks, timeline } from "./_data/profile";
import { books } from "./_data/books";
import { labItems } from "./_data/lab";
import { LabGallery } from "@/components/LabGallery";
import { BeerMug, BrazilFlag, SaoPauloFlag } from "@/components/BioIcons";
import { TrackLink } from "@/components/TrackLink";
import { featured } from "./_data/music";
import { accents } from "./_data/palette";
import { CutRow } from "@/components/CutRow";
import { DreamLink } from "@/components/DreamLink";
import { Rise } from "@/components/Rise";
import { MusicCard } from "@/components/MusicCard/MusicCard";
import { HoverPreviewLink } from "@/components/ui/hover-preview";
import portrait from "@/public/myself.jpg";
import styles from "./Home.module.css";

export type HomePost = PostCardData;
type HomeProps = { postsListData: HomePost[] };
const socialIcons = [FiGithub, FiLinkedin, FiInstagram, FiYoutube];

export default function Home({ postsListData }: HomeProps) {
  return (
    <main className={styles.page} id="inicio">
      <section className={styles.intro} aria-labelledby="intro-title">
        <Rise mode="load" index={0} className={styles.introTop}>
          <Image src={portrait} alt="Ivan Freire" width={64} height={64} priority className={styles.avatar} />
          <div className={styles.identity}>
            <h1 id="intro-title"><TrackLink track={featured.nome} accent={accents.violet}>Ivan Freire</TrackLink></h1>
            <p className={styles.subtitle} data-typography-subtitle>Entre diversas contradições, curiosidades e enquadramentos</p>
          </div>
        </Rise>
        <div className={styles.music}><MusicCard /></div>
        <Rise mode="load" index={1} className={styles.bio}>
          <p><TrackLink track={featured.brasil} accent={accents.green} icon={<BrazilFlag className={styles.bioIcon} />}>Brasileiro</TrackLink>, <TrackLink track={featured.paulista} accent={accents.rose} icon={<SaoPauloFlag className={styles.bioIcon} />}>Paulista</TrackLink> e <TrackLink track={featured.santaCecilia} accent={accents.amber} icon={<BeerMug className={styles.bioIcon} />}>Santa Cecílier</TrackLink>. Amo construir coisas novas, resolver problemas reais e, principalmente, aprender. Hoje, como CTO da <HoverPreviewLink href={brioLink.href} preview={brioLink.preview} target="_blank" rel="noopener noreferrer">{brioLink.text}</HoverPreviewLink>, ajudo a transformar a forma como crianças aprendem.</p>
          <div className={styles.dream}><DreamLink href="/world">Meu sonho é conhecer o mundo enquanto construo e inspiro pessoas.</DreamLink></div>
        </Rise>
        <Rise mode="load" index={2} className={styles.socials} label="Redes sociais">
          {socialLinks.map((social, index) => {
            const Icon = socialIcons[index];
            return (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} (abre em nova aba)`}>
                {Icon ? <Icon size={15} aria-hidden="true" /> : <span aria-hidden="true">𝕏</span>}
                <span>{social.name}</span>
              </a>
            );
          })}
        </Rise>
      </section>

      <section className={styles.journey} id="trajetoria" aria-label="Trajetória">
        <ol className={styles.timeline}>
          {timeline.map((entry, entryIndex) => "cut" in entry ? (
            <Rise as="li" key={`cut-${entryIndex}`} index={entryIndex} className={styles.cut}>
              <CutRow label={entry.cut} photos={cutPhotos} />
            </Rise>
          ) : (
            <Rise as="li" key={entry.year} index={entryIndex}>
              <time className={styles.year} dateTime={entry.year}>{entry.year}</time>
              <div className={styles.timelineText}>
                {entry.paragraphs.map((parts, index) => (
                  <p key={index}>
                    {parts.map((part, partIndex) => part.href && part.preview ? (
                      <HoverPreviewLink key={partIndex} variant="ghost" href={part.href} preview={part.preview} target="_blank" rel="noopener noreferrer">{part.text}</HoverPreviewLink>
                    ) : part.href ? (
                      <a key={partIndex} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>
                    ) : part.text)}
                  </p>
                ))}
              </div>
            </Rise>
          ))}
        </ol>
      </section>

      <section id="artigos" className={styles.section} aria-labelledby="artigos-title">
        <Rise className={styles.sectionHeading}>
          <h2 id="artigos-title">Anotações</h2>
          <Link href="/artigos" className={styles.more} aria-label="Mais anotações: abrir todas as anotações">Mais</Link>
        </Rise>
        <div className={styles.postsGrid}>
          {postsListData.slice(0, 2).map((post, index) => (
            <Rise key={post._id} index={index + 1}><PostCard post={post} index={index} /></Rise>
          ))}
          {postsListData.length === 0 && <p className={styles.empty}>Novos textos em breve.</p>}
        </div>
      </section>

      <section id="livros" className={styles.section} aria-labelledby="livros-title">
        <Rise className={styles.sectionHeading}>
          <h2 id="livros-title">Biblioteca</h2>
          <Link href="/livros" className={styles.more} aria-label="Mais livros: abrir a biblioteca completa">Mais</Link>
        </Rise>
        <div className={styles.booksGrid}>
          {books.slice(0, 4).map((book, index) => <Rise key={book.id} index={index + 1}><BookCard book={book} /></Rise>)}
        </div>
      </section>

      <section id="lab" className={styles.section} aria-labelledby="lab-title">
        <Rise className={`${styles.sectionHeading} ${styles.labHeading}`}>
          <h2 id="lab-title">Laboratório</h2>
        </Rise>
        <div className={styles.labGallery}>
          <Rise><LabGallery items={labItems} /></Rise>
        </div>
      </section>

    </main>
  );
}
