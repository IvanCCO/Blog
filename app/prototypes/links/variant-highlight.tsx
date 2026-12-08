"use client";

import { Accent, CardCaption, ProjectIcon, type VariantLinkProps } from "./prototype-link";
import { PreviewShell } from "./preview-shell";
import styles from "./variants.module.css";

export function HighlightLink({ project, children, ...props }: VariantLinkProps) {
  return (
    <PreviewShell className={styles.shell} trigger={<a {...props} className={styles.highlight} style={Accent({ project })}>{children}</a>}>
      <div className={styles.note} style={Accent({ project })}>
        <div className={styles.noteArt}>
          {project.kindle ? <div className={styles.bookTransfer}><span><ProjectIcon project={project} size={52} /></span><i>→</i><b>N</b></div> : <div className={styles.symbol}><ProjectIcon project={project} size={50} /></div>}
          <span className={styles.artLabel}>{project.kindle ? "Entre uma página e uma ideia." : project.title}</span>
        </div>
        <div className={styles.noteBody}><div className={styles.eyebrow}><CardCaption project={project} /></div><h3>{project.title}</h3><p>{project.description}</p></div>
      </div>
    </PreviewShell>
  );
}
