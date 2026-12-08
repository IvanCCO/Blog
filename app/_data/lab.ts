import type { StaticImageData } from "next/image";
import anotherGrid from "@/public/lab/another-grid.png";
import kindle2notion from "@/public/lab/kindle2notion.png";

export type LabItem = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  /** Sem href, o item é apenas uma imagem com legenda. */
  href?: string;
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
    id: "kindle2notion",
    title: "Kindle2Notion",
    description: "Dos destaques do Kindle para as páginas do Notion.",
    image: kindle2notion,
    alt: "Página do Kindle2Notion, ferramenta que leva os destaques do Kindle para o Notion.",
    href: "https://www.kindletwonotion.com/en",
  },
];
