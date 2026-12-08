import type { StaticImageData } from "next/image";
import anotherGrid from "@/public/lab/another-grid.webp";
import kindle2notion from "@/public/lab/kindle2notion.webp";
import cachorroNaPraia from "@/public/lab/cachorro-na-praia.webp";
import fotografiaNoturna from "@/public/lab/fotografia-noturna.webp";
import arvoreGigante from "@/public/lab/arvore-gigante.webp";
import metroLotado from "@/public/lab/metro-lotado.webp";
import violaoNoturno from "@/public/lab/violao-noturno.webp";
import mementoTasks from "@/public/lab/memento-tasks.webp";

export type LabItem = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  /** Sem href, o item é apenas uma imagem com legenda. */
  href?: string;
  /** Oculta a legenda e os efeitos visuais para fotos simples. */
  showCaption?: boolean;
  /** Exibe a imagem em um enquadramento vertical de celular. */
  phoneFrame?: boolean;
};

export const labItems: LabItem[] = [
  {
    id: "another-grid",
    title: "Another Grid",
    description: "Uma extensão para experimentar grids em qualquer site.",
    image: anotherGrid,
    alt: "Extensão Another Grid sobre uma página sobre o grid suíço, com guias e controles de layout.",
    href: "https://github.com/IvanCCO/another-grid-plugin",
  },
  {
    id: "cachorro-na-praia",
    title: "Um mergulho",
    description: "Uma tarde de sol e água com meu cachorro.",
    image: cachorroNaPraia,
    alt: "Cachorro na água, sob um guarda-sol rosa, em um dia ensolarado.",
    showCaption: false,
  },
  {
    id: "kindle2notion",
    title: "Kindle2Notion",
    description: "Dos destaques do Kindle para as páginas do Notion.",
    image: kindle2notion,
    alt: "Página do Kindle2Notion, ferramenta que leva os destaques do Kindle para o Notion.",
    href: "https://www.kindletwonotion.com/en",
  },
  {
    id: "fotografia-noturna",
    title: "Luz no escuro",
    description: "Uma cena noturna em um ambiente iluminado por luminárias circulares.",
    image: fotografiaNoturna,
    alt: "Pessoa fotografando em um ambiente escuro com luminárias circulares acesas ao fundo.",
    showCaption: false,
  },
  {
    id: "arvore-gigante",
    title: "Olhando para cima",
    description: "Uma árvore gigante em plena floresta.",
    image: arvoreGigante,
    alt: "Tronco de uma árvore gigante visto de baixo, subindo até a copa verde contra o céu azul.",
    showCaption: false,
  },
  {
    id: "metro-lotado",
    title: "Hora do rush",
    description: "Uma plataforma de metrô lotada de gente.",
    image: metroLotado,
    alt: "Plataforma de metrô lotada de pessoas, com dutos alaranjados no teto e a placa amarela de embarque e saída ao fundo.",
    showCaption: false,
  },
  {
    id: "violao-noturno",
    title: "Violão na noite",
    description: "Um violão tocado à noite, com a cidade ao fundo.",
    image: violaoNoturno,
    alt: "Pessoa tocando violão ao lado de um muro de concreto, à noite, com a silhueta de prédios ao fundo e um skate encostado.",
    showCaption: false,
  },
  {
    id: "memento-tasks",
    title: "Tarefas com prazo",
    description: "Juntei minhas tarefas do Notion à porcentagem da vida já vivida: produtividade com prazo de validade.",
    image: mementoTasks,
    alt: "Tela de bloqueio com tarefas sincronizadas do Notion e uma barra mostrando 27,08% da vida já vivida.",
    phoneFrame: true,
  },
];
