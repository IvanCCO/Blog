import { Providers } from "./providers";
import "./globals.css";
import { Metadata, Viewport } from "next";
import { formatUrlDefault } from "./_lib/formatUrl";
import { Analytics } from "@vercel/analytics/react";
import { Blog, WithContext } from "schema-dts";
import Script from "next/script";
import { allPosts } from "@/.contentlayer/generated";
import Header from "@/components/Header";
import { lora } from "./fonts";

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#16141c" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ivanfreire.me"),
  title: "Ivan Freire",
  description:
    "Nesse blog compartilho minha jornada, vivências, derrotas, vitórias e desafios.",
  authors: { name: "Ivan Freire" },
  keywords: ["livro", "empreendedorismo", "tecnologia"],
  openGraph: {
    siteName: "Ivan Freire",
    title: "Ivan Freire",
    description:
      "Nesse blog compartilho Minha jornada, vivências, derrotas, vitórias e desafios.",
    images: formatUrlDefault("logo-taxco.png"),
    type: "article",
  },
  twitter: {
    title: "Ivan Freire",
    description:
      "Nesse blog compartilho Minha jornada, vivências, derrotas, vitórias e desafios.",
    images: formatUrlDefault("logo-taxco.png"),
  },
  alternates: {
    canonical: "https://www.ivanfreire.me"
  }
};

const jsonLd: WithContext<Blog> =
{
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Ivan Freire",
  url: "https://www.ivanfreire.me",
  inLanguage: 'pt-BR',
  description: "Nesse blog compartilho Minha jornada, vivências, derrotas, vitórias e desafios.",
  blogPost: {
    "@id": allPosts.reduce((latest, post) => {
      return new Date(post.createdAt) > new Date(latest.createdAt) ? post : latest;
    }, allPosts[0])._id
  },
  about: "My Life",
  author: "Ivan Freire",
  character: {
    "@type": "Person",
    name: "Ivan Freire",
  },
  creator: {
    "@type": "Person",
    name: "Ivan Freire",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <noscript><style>{".rise-view{opacity:1!important;transform:none!important}"}</style></noscript>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="https://unpkg.com/react-grab@0.2.0/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <Script
        id="blog-root-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <body className={`${lora.variable} bg-he-background`}>
        <Providers>
          <Header />
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
