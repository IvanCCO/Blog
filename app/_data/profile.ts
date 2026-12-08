import type { LinkPreviewData } from "@/components/ui/hover-preview";

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/IvanCCO" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ivan-f-m-medeiros" },
  { name: "Instagram", href: "https://www.instagram.com/ivanfreiremm" },
  { name: "YouTube", href: "https://www.youtube.com/@ivanfreirem" },
  { name: '"Twitter"', href: "https://x.com/EuSouIvanFreire" },
];

export type TimelinePart = { text: string; href?: string; preview?: LinkPreviewData };
export type TimelineYear = { year: string; paragraphs: TimelinePart[][] };
/** Uma "linha de corte" entre períodos da timeline (brincadeira). */
type TimelineCut = { cut: string };
export type TimelineEntry = TimelineYear | TimelineCut;

const link = (text: string, href: string, preview: LinkPreviewData): TimelinePart => ({ text, href, preview });
/** Trecho que só mostra uma pré-visualização (sem destino): vira botão. */
const peek = (text: string, preview: LinkPreviewData): TimelinePart => ({ text, preview });

export const timeline: TimelineEntry[] = [
  {
    year: "2026",
    paragraphs: [[
      { text: "Hora de botar o conhecimento à prova: entrei na " },
      link("Brio", "https://brioeducacional.com.br", { title: "Brio Educação", description: "Aprendizagem personalizada dentro da sala de aula. E é muito divertido.", image: "/previews/brio-team.webp", icon: "/previews/brio-icon.png", color: "#6ea0ff" }),
      { text: ", e comecei a " },
      link("enxergar o mundo de outras formas", "https://www.youtube.com/watch?v=hQzs__Gj_SA", { title: "“I Think I Can Do Anything.” — Kanye West", description: "O vídeo que mudou o jeito como eu enxergo o mundo.", video: { id: "hQzs__Gj_SA" }, color: "#bda8eb" }),
      { text: "." },
    ]],
  },
  {
    year: "2025",
    paragraphs: [[
      { text: "Decidi que ia ser empreendedor e fui " },
      link("atrás do que eu queria", "https://www.youtube.com/watch?v=0E_SikfkySQ", { title: "Minha trajetória", description: "O vídeo que fiz para me expressar em vez de competir.", video: { id: "0E_SikfkySQ" }, color: "#e9b977" }),
      { text: ", me " },
      link("desafiei ao máximo", "https://www.youtube.com/watch?v=Cye6k7CyhEU&t=1s", { title: "Por que você deveria fugir da competição?", description: "Criar em vez de competir: o vídeo.", video: { id: "Cye6k7CyhEU", start: 1 }, color: "#9dd6bd" }),
      { text: " e " },
      link("vivi com intensidade", "https://www.linkedin.com/feed/update/urn:li:activity:7346187152038187008/", { title: "Post no LinkedIn", description: "Veja o post no LinkedIn.", image: "/previews/google-for-startups.webp", imageOnly: true, color: "#f0a8ac" }),
      { text: "." },
    ]],
  },
  {
    year: "2024",
    paragraphs: [[
      { text: "Gosto muito de ler, então criei o " },
      link("KindleTwoNotion", "https://kindletwonotion.com", { title: "KindleTwoNotion", description: "Envia os destaques e as anotações do seu Kindle direto para o Notion.", image: "/previews/kindletwonotion.webp", icon: "/previews/kindletwonotion-icon.jpg", color: "#e9b977" }),
      { text: " e pensei em cobrar por isso." },
    ]],
  },
  {
    year: "2023",
    paragraphs: [[
      { text: "Primeiro emprego como dev no " },
      link("C6 Bank", "https://c6bank.com", { title: "C6 Bank", description: "Sistemas financeiros e integrações.", image: "/previews/c6-bank.webp", imageOnly: true, imageAspect: 766 / 400, color: "#bda8eb" }),
      { text: ", e virei o maluco do " },
      link("Vim", "https://github.com/IvanCCO/nvim", { title: "nvim", description: "Minha configuração pessoal, baseada no LazyVim, com meus próprios atalhos.", color: "#9dd6bd" }),
      { text: "." },
    ]],
  },
  {
    year: "2022",
    paragraphs: [[
      { text: "Entrei na " },
      link("faculdade", "https://sptech.school/", { title: "SPTech School", description: "A faculdade de tecnologia, em São Paulo, onde estudei.", color: "#92cddd" }),
      { text: " e fiz muitos projetos, como o " },
      link("Point", "https://youtu.be/gsrfYBNBXMc?t=86", { title: "Point", description: "A apresentação do projeto, no YouTube.", video: { id: "gsrfYBNBXMc", start: 86 }, color: "#f0a8ac" }),
      { text: " e o " },
      link("Star Travel", "https://github.com/IvanCCO/StarTravel", { title: "Star Travel", description: "Viajar é viver.", color: "#92cddd" }),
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
    image: "/previews/brio.webp",
    icon: "/previews/brio-icon.png",
    color: "#6ea0ff",
  } satisfies LinkPreviewData,
};

/** Os anos "cortados": aparecem dentro do buraco da linha de corte, no mesmo formato da timeline (ano, texto e links com pré-visualização). */
export const cutEntries: TimelineYear[] = [
  {
    year: "2021",
    paragraphs: [[
      { text: "A vida começou a " },
      peek("voltar ao normal", { title: "Praia", description: "", image: "/previews/praia.webp", imageOnly: true, imageAspect: 4 / 3, color: "#9dd6bd" }),
      { text: " aos poucos e tentei ser " },
      link("pro player de Fortnite", "https://www.youtube.com/watch?v=WHDftJ_4IoA", { title: "Pro player de Fortnite", description: "", video: { id: "WHDftJ_4IoA" }, color: "#bda8eb" }),
      { text: "." },
    ]],
  },
  {
    year: "2020",
    paragraphs: [[
      { text: "A " },
      peek("pandemia me deixou maluco", { title: "Pandemia", description: "", image: "/previews/pandemia.webp", imageOnly: true, imageAspect: 4 / 3, color: "#f0a8ac" }),
      { text: " e fiquei fazendo " },
      peek("muita arte", { title: "Arte", description: "", images: ["/previews/arte-1.webp", "/previews/arte-2.webp", "/previews/arte-3.webp"], color: "#e9b977" }),
      { text: "." },
    ]],
  },
  {
    year: "2012",
    paragraphs: [[
      { text: "Gostava de " },
      peek("atuar", { title: "Atuar", description: "", image: "/previews/atuar-teatro.webp", imageOnly: true, imageAspect: 804 / 400, color: "#92cddd" }),
      { text: " e jogar bola." },
    ]],
  },
];
