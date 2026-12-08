import { books } from "../_data/books";
import { BookCard } from "@/components/BookCard";
import { CollectionPage } from "@/components/CollectionPage";

export default function Library() {
  return (
    <CollectionPage title="Biblioteca" backHref="/#livros" variant="books">
      {books.map(book => <BookCard key={book.id} book={book} />)}
    </CollectionPage>
  );
}
