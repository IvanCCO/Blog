import { books } from "../_data/books";
import { BookCard } from "@/components/BookCard";
import { BookPreloader } from "@/components/BookPreloader";
import { CollectionPage } from "@/components/CollectionPage";

// Os primeiros livros carregam com prioridade; o restante é baixado em segundo plano.
const PRIORITY_COUNT = 12;
const backgroundCovers = books.slice(PRIORITY_COUNT).flatMap(book => (book.imageUrl ? [book.imageUrl] : []));

export default function Library() {
  return (
    <CollectionPage title="Biblioteca" backHref="/#livros" variant="books">
      {books.map((book, index) => <BookCard key={book.id} book={book} headingLevel={2} priority={index < PRIORITY_COUNT} />)}
      <BookPreloader urls={backgroundCovers} />
    </CollectionPage>
  );
}
