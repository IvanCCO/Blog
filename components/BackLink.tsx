import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./BackLink.module.css";

export function BackLink({ href, children = "Voltar" }: { href: string; children?: string }) {
  return (
    <Link href={href} className={styles.back}>
      <FiArrowLeft aria-hidden="true" size={14} />{children}
    </Link>
  );
}
