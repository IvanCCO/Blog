"use client";

import { createContext, useContext, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import type { LinkPreviewData } from "@/components/ui/hover-preview";
import { FiActivity, FiArrowUpRight, FiBookOpen, FiCode, FiCompass, FiCreditCard } from "react-icons/fi";
import { HighlightLink } from "./variant-highlight";
import { EmblemLink } from "./variant-emblem";
import { CutoutLink } from "./variant-cutout";

export const VariantContext = createContext(0);
export type Project = {
  title: string;
  description: string;
  color: string;
  label: string;
  photo: string;
  icon: typeof FiBookOpen;
  kindle?: boolean;
};

export type VariantLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  project: Project;
};

export function ProjectIcon({ project, size = 17 }: { project: Project; size?: number }) {
  const Icon = project.icon;
  return <Icon size={size} aria-hidden="true" />;
}

export function Accent({ project }: { project: Project }): CSSProperties {
  return { "--project-accent": project.color } as CSSProperties;
}

export function CardCaption({ project }: { project: Project }) {
  return <><span>{project.label}</span><FiArrowUpRight size={15} aria-hidden="true" /></>;
}

export function PrototypeLink({ preview, ...props }: ComponentPropsWithoutRef<"a"> & { href: string; preview: LinkPreviewData }) {
  const variant = useContext(VariantContext);
  const projects: Record<string, Project> = {
    KindleTwoNotion: { ...preview, color: "#e9b977", label: "Projeto pessoal · 2024", photo: "/prototypes/links/books.jpg", icon: FiBookOpen, kindle: true },
    "South’s Eagles": { ...preview, color: "#9dd6bd", label: "Sensores & dados · 2024", photo: "/prototypes/links/project.jpg", icon: FiActivity },
    "C6 Bank": { ...preview, color: "#bda8eb", label: "Experiência · 2023", photo: "/prototypes/links/project.jpg", icon: FiCreditCard },
    Point: { ...preview, color: "#f0a8ac", label: "Projeto na faculdade · 2022", photo: "/prototypes/links/project.jpg", icon: FiCode },
    "Start Travel": { ...preview, color: "#92cddd", label: "Projeto na faculdade · 2022", photo: "/prototypes/links/travel.jpg", icon: FiCompass },
  };
  const project = projects[preview.title] ?? projects.KindleTwoNotion;
  const Component = [HighlightLink, EmblemLink, CutoutLink][variant];
  return <Component {...props} project={project} />;
}
