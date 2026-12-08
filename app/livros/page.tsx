import type { Metadata } from "next";
import Library from "./Library";

export const metadata: Metadata = {
  title: "Biblioteca — Ivan Freire",
  description: "Livros sobre tecnologia, literatura, negócios e ideias que acompanham a minha jornada.",
  alternates: { canonical: "/livros" },
};

export default function BooksPage() {
  return <Library />;
}
