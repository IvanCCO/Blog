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
/** Uma "linha de corte" entre períodos da timeline (brincadeira). */
type TimelineCut = { cut: string };
export type TimelineEntry = TimelineYear | TimelineCut;

const link = (text: string, href: string, preview: LinkPreviewData): TimelinePart => ({ text, href, preview });

export const timeline: TimelineEntry[] = [
  {
    year: "2026",
    paragraphs: [[
      { text: "Decidi cair no empreendedorismo e entrei na " },
      link("Brio", "https://brioeducacional.com.br", { title: "Brio Educação", description: "Aprendizagem personalizada dentro da sala de aula. E é muito divertido.", image: "/previews/brio-team.jpg", icon: "/previews/brio-icon.png", color: "#6ea0ff" }),
      { text: ". É muito divertido." },
    ]],
  },
  {
    year: "2025",
    paragraphs: [[
      { text: "Entendi que " },
      link("podia fazer qualquer coisa", "https://www.youtube.com/watch?v=0E_SikfkySQ", { title: "Minha trajetória", description: "O vídeo que fiz para me expressar em vez de competir.", video: { id: "0E_SikfkySQ" }, color: "#e9b977" }),
      { text: ", fui me " },
      link("desafiar ao máximo", "https://www.youtube.com/watch?v=Cye6k7CyhEU&t=1s", { title: "Por que você deveria fugir da competição?", description: "Criar em vez de competir: o vídeo.", video: { id: "Cye6k7CyhEU", start: 1 }, color: "#9dd6bd" }),
      { text: " e " },
      link("vivi com intensidade", "https://www.linkedin.com/feed/update/urn:li:activity:7346187152038187008/", { title: "Post no LinkedIn", description: "Veja o post no LinkedIn.", color: "#f0a8ac" }),
      { text: "." },
    ]],
  },
  {
    year: "2024",
    paragraphs: [[
      { text: "Criei o " },
      link("KindleTwoNotion", "https://kindletwonotion.com", { title: "KindleTwoNotion", description: "Destaques e anotações do Kindle organizados no Notion.", image: "/previews/kindletwonotion.png", icon: "/previews/kindletwonotion-icon.jpg", color: "#e9b977" }),
      { text: ", um " },
      link("bot de Valorant", "https://github.com/IvanCCO/ValorantCompBot", { title: "ValorantCompBot", description: "Bot de Discord que sorteia a composição de agentes da partida. Escrito em Go.", color: "#f0a8ac" }),
      { text: " e entrei no " },
      link("South’s Eagles", "https://github.com/orgs/South-s-Eagles/repositories", { title: "South’s Eagles", description: "Projeto da faculdade que conecta sensores e dados para acompanhar níveis de estresse.", color: "#9dd6bd" }),
      { text: "." },
    ]],
  },
  {
    year: "2023",
    paragraphs: [[
      { text: "Comecei no backend do " },
      link("C6 Bank", "https://c6bank.com", { title: "C6 Bank", description: "Sistemas financeiros e integrações.", color: "#bda8eb" }),
      { text: " e mergulhei em " },
      link("Kubernetes", "https://github.com/IvanCCO/KubeKubeKube", { title: "KubeKubeKube", description: "Anotações e arquivos de configuração do meu aprendizado de clusters.", color: "#92cddd" }),
      { text: " e " },
      link("Neovim", "https://github.com/IvanCCO/nvim", { title: "nvim", description: "Minha configuração pessoal, baseada no LazyVim, com meus próprios atalhos.", color: "#9dd6bd" }),
      { text: "." },
    ]],
  },
  {
    year: "2022",
    paragraphs: [[
      { text: "Entrei na faculdade e comecei a construir, como o " },
      link("Point", "https://youtu.be/gsrfYBNBXMc?t=86", { title: "Point", description: "A apresentação do projeto, no YouTube.", color: "#f0a8ac" }),
      { text: " e o " },
      link("Start Travel", "https://github.com/IvanCCO/StarTravel", { title: "Start Travel", description: "Viajar é viver.", color: "#92cddd" }),
      { text: "." },
    ]],
  },
  { cut: "Muita coisa foi cortada por fins didáticos" },
  {
    year: "2004",
    paragraphs: [[{ text: "Nasci." }]],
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

/** Fotos que aparecem no "buraco" da linha de corte da timeline (em ordem cronológica). */
export const cutPhotos = [
  { year: "2007", src: "/timeline/2007.jpg", alt: "Eu criança, fantasiado de vampiro" },
  { year: "2013", src: "/timeline/2013.jpg", alt: "Eu com o rosto pintado de caveira" },
  { year: "2021", src: "/timeline/2021.jpg", alt: "Eu em uma pedra, com a praia ao fundo" },
];
