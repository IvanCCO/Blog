"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/livros" || pathname === "/artigos") return null;

  return (
    <header className="site-header">
      <Link href="/" className="font-heading">Voltar</Link>
    </header>
  );
}
