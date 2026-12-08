"use client";

import { Accent, ProjectIcon, type VariantLinkProps } from "./prototype-link";
import { PreviewShell } from "./preview-shell";
import styles from "./variants.module.css";

export function EmblemLink({ project, children, ...props }: VariantLinkProps) {
  return (
    <PreviewShell width={330} className={styles.shell} trigger={<a {...props} className={styles.emblem} style={Accent({ project })}><span className={styles.inlineIcon}><ProjectIcon project={project} size={14} /></span>{children}</a>}>
      <div className={styles.identityCard} style={Accent({ project })}>
        <div className={styles.identityTop}><div className={styles.appIcon}><ProjectIcon project={project} size={34} /></div><div><h3>{project.title}</h3><span>{project.label}</span></div></div>
        <p>{project.description}</p>
        <div className={styles.identityFooter}><span>{project.kindle ? "Kindle → Notion" : "Um pedaço da minha trajetória"}</span><span aria-hidden="true">↗</span></div>
      </div>
    </PreviewShell>
  );
}
