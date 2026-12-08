"use client";

import { BackLink } from "../BackLink";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/livros" || pathname === "/artigos" || pathname === "/world") return null;

  return (
    <header className="site-header">
      <BackLink href="/" />
    </header>
  );
}
