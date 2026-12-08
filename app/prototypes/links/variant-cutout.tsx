"use client";

import Image from "next/image";
import { Accent, CardCaption, ProjectIcon, type VariantLinkProps } from "./prototype-link";
import { PreviewShell } from "./preview-shell";
import styles from "./variants.module.css";

export function CutoutLink({ project, children, ...props }: VariantLinkProps) {
  return (
    <PreviewShell width={280} className={styles.shell} trigger={<a {...props} className={styles.cutout} style={Accent({ project })}><span className={styles.miniPhoto}><Image src={project.photo} alt="" width={25} height={20} /></span>{children}<span className={styles.linkArrow} aria-hidden="true">↗</span></a>}>
      <div className={styles.postcard} style={Accent({ project })}>
        <div className={styles.postcardPhoto}><Image src={project.photo} alt="" fill sizes="280px" /><span className={styles.photoBadge}><ProjectIcon project={project} size={20} /></span></div>
        <div className={styles.postcardBody}><div className={styles.eyebrow}><CardCaption project={project} /></div><h3>{project.title}</h3><p>{project.description}</p></div>
      </div>
    </PreviewShell>
  );
}
