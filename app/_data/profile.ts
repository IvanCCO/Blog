import type { LinkPreviewData } from "@/components/ui/hover-preview";

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/IvanCCO" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ivan-f-m-medeiros" },
  { name: "Instagram", href: "https://www.instagram.com/ivanfreiremm" },
  { name: "YouTube", href: "https://www.youtube.com/@ivanfreirem" },
  { name: '"Twitter"', href: "https://x.com/EuSouIvanFreire" },
];

type TimelinePart = { text: string; href?: string; preview?: LinkPreviewData };
type TimelineYear = { year: string; paragraphs: TimelinePart[][] };

export const timeline: TimelineYear[] = [
  {
    year: "2024",
    paragraphs: [
      [
        { text: "Criei o " },
        { text: "KindleTwoNotion", href: "https://kindletwonotion.com", preview: { title: "KindleTwoNotion", description: "Destaques e anotações do Kindle organizados no Notion.", image: "/previews/kindletwonotion.png", icon: "/previews/kindletwonotion-icon.jpg", color: "#e9b977" } },
        { text: " para levar meus destaques e anotações do Kindle ao Notion." },
      ],
      [
        { text: "Na faculdade, participei do " },
        { text: "South’s Eagles", href: "https://github.com/orgs/South-s-Eagles/repositories", preview: { title: "South’s Eagles", color: "#9dd6bd", description: "Repositórios do projeto que conecta sensores e dados para acompanhar níveis de estresse." } },
        { text: ", conectando sensores e dados para acompanhar níveis de estresse." },
      ],
    ],
  },
  {
    year: "2023",
    paragraphs: [
      [
        { text: "Comecei a trabalhar com desenvolvimento backend no " },
        { text: "C6 Bank", href: "https://c6bank.com", preview: { title: "C6 Bank", color: "#bda8eb", description: "Onde trabalhei com desenvolvimento backend, sistemas financeiros e integrações." } },
        { text: ", criando sistemas financeiros e integrações." },
      ],
    ],
  },
  {
    year: "2022",
    paragraphs: [
      [
        { text: "Entrei na faculdade e comecei a construir projetos como o " },
        { text: "Point", href: "https://youtu.be/gsrfYBNBXMc?t=86", preview: { title: "Point", color: "#f0a8ac", description: "Assista à apresentação do projeto no YouTube." } },
        { text: " e o " },
        { text: "Start Travel", href: "https://github.com/IvanCCO/StarTravel", preview: { title: "Start Travel", color: "#92cddd", description: "Código do projeto que comecei a construir na faculdade." } },
        { text: "." },
      ],
    ],
  },
];

export const brioLink = {
  text: "Brio",
  href: "https://brioeducacional.com.br",
  preview: {
    title: "Brio Educação",
    description: "Plataforma educacional com aprendizagem personalizada, BNCC e gamificação para escolas e famílias.",
    image: "/previews/brio.png",
    icon: "/previews/brio-icon.png",
    color: "#6ea0ff",
  } satisfies LinkPreviewData,
};
