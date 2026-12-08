"use client";
import styles from "@/components/ReadingPage.module.css";
import { useState } from "react";
import Footer from "../../../components/Footer";
import MarkdownFormatter from "../../../components/MarkdownFormatter";

import { Box, Skeleton, SkeletonCircle, SkeletonText } from "@chakra-ui/react";
import ProgressBar from "../../../components/ProgressBar";
import { ImageBlock } from "./ImageBlock";
import { ProfileRow } from "./ProfileRow";
import { Post as PostType } from 'contentlayer/generated'
import { Signature } from "@/components/Signature";


type PostProps = {
  postData: PostType;
};

export default function Post({ postData }: PostProps) {

  const [article, _] = useState<PostType | null>(postData);

  const ProfileRowSkeleton = (
    <Box boxShadow="lg" w={"50%"}>
      <SkeletonCircle size="10" />
      <SkeletonText mt="4" noOfLines={2} spacing="4" skeletonHeight="2" />
    </Box>
  );

  const PostPage: React.FC = () => {
    return (
      <>
        <ProgressBar />
        <main className={styles.article}>
          <div className="space-y-4">
            {article ? (
              <>
                <h1 className={styles.title}>
                  {article.title}
                </h1>
                <p data-typography-subtitle className={styles.subtitle}>
                  {article.description}
                </p>
              </>
            ) : (
              <Skeleton height="30px" />
            )}
          </div>
          <div className="py-6">
            {article && (
              <ImageBlock
                imagePath={article.imageUrl}
                imageAlt={article.imageAlt}
              />
            )}
          </div>

          <div>
            {article ? (
              <MarkdownFormatter text={article?.body.raw} />
            ) : (
              <SkeletonText mt={3} noOfLines={4} />
            )}
            <Signature />
          </div>

          <Footer />
        </main>
      </>
    );
  };

  return <PostPage />;
}
