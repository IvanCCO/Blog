"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <header className="site-header">
      <Link href="/" className="font-heading">← Ivan Freire</Link>
      <nav aria-label="Navegação principal">
        <Link href="/#trajetoria">Trajetória</Link>
        <Link href="/#artigos">Artigos</Link>
        <Link href="/#livros">Livros</Link>
      </nav>
    </header>
  );
}
