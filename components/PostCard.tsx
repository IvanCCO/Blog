"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/.contentlayer/generated";
import { usePenColor } from "./usePenColor";
import styles from "./PostCard.module.css";

export type PostCardData = Pick<Post, "_id" | "title" | "description" | "tag" | "createdAt" | "url" | "imageUrl" | "imageAlt">;

export function PostCard({ post, index }: { post: PostCardData; index: number }) {
  const [failed, setFailed] = useState(false);
  const pen = usePenColor();
  const localImage = post.imageUrl.startsWith("/internal_posts/");
  return (
    <Link href={post.url} className={styles.card} data-pen style={pen.style} {...pen.handlers}>
      <div className={styles.cover}>
        {localImage && !failed ? (
          <Image src={post.imageUrl} alt={post.imageAlt || ""} fill sizes="(max-width: 600px) 45vw, 280px" style={{ objectFit: "cover" }} onError={() => setFailed(true)} />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">
            <span>{post.tag}</span>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
          </div>
        )}
      </div>
      <h3><span className="pen-underline">{post.title}</span></h3>
      <p>{post.description}</p>
    </Link>
  );
}
