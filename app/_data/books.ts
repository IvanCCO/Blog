export type BookCategory = "Tecnologia" | "Literatura" | "Negócios" | "Ideias e sociedade";

/** Todo livro precisa de um link da Amazon (de preferência o de afiliado: amzn.to, a.co ou link.amazon). */
export type AmazonUrl = `https://amzn.to/${string}` | `https://a.co/${string}` | `https://link.amazon/${string}` | `https://www.amazon.${string}`;

export type Book = {
  id: string;
  title: string;
  author: string;
  imageUrl: string | null;
  href: AmazonUrl;
  category: BookCategory;
  sourceCommit: string;
};

// Recovered from both generations of Suggestions.tsx in Git history.
// Translated names of the same work are deduplicated; reading status is unknown.
export const books: Book[] = [
  {
    "id": "aprendizagem-autorregulada",
    "title": "Aprendizagem Autorregulada",
    "author": "Evely Boruchovitch; Maria Aparecida Mezzalira Gomes",
    "imageUrl": "https://books.google.com/books/content?id=o9zODwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
    "href": "https://link.amazon/B0eAoWotq",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "brasil-uma-biografia",
    "title": "Brasil: uma biografia",
    "author": "Lilia Moritz Schwarcz; Heloisa Murgel Starling",
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9788535925661-L.jpg",
    "href": "https://link.amazon/B0iNF4MuL",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "a-interacao-da-cor",
    "title": "A interação da cor",
    "author": "Josef Albers",
    "imageUrl": "/books/a-interacao-da-cor.png",
    "href": "https://link.amazon/B0dTFVTwv",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "sidarta",
    "title": "Sidarta",
    "author": "Hermann Hesse",
    "imageUrl": "https://www.record.com.br/cdn/shop/files/fbdf8b1edb916210d436ec54c5b3ca43.jpg?v=1795740250",
    "href": "https://link.amazon/B03zPYMoc",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Literatura"
  },
  {
    "id": "o-mito-de-sisifo",
    "title": "O mito de Sísifo",
    "author": "Albert Camus",
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9788501111647-L.jpg",
    "href": "https://link.amazon/B0ghKSynW",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "the-elements-of-typographic-style",
    "title": "The Elements of Typographic Style",
    "author": "Robert Bringhurst",
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780881792126-L.jpg",
    "href": "https://link.amazon/B013kyzbt",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Tecnologia"
  },
  {
    "id": "um-preco-muito-alto",
    "title": "Um preço muito alto",
    "author": "Carl Hart",
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9788537812648-L.jpg",
    "href": "https://link.amazon/B050ewEbO",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "capitaes-da-areia",
    "title": "Capitães da Areia",
    "author": "Jorge Amado",
    "imageUrl": "/books/capitaes-da-areia-jose-olympio.png",
    "href": "https://link.amazon/B0bQEIIJH",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Literatura"
  },
  {
    "id": "a-regra-e-nao-ter-regras",
    "title": "A regra é não ter regras",
    "author": "Reed Hastings; Erin Meyer",
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9786555600315-L.jpg",
    "href": "https://link.amazon/B02DjyuNZ",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Negócios"
  },
  {
    "id": "as-veias-abertas-da-america-latina",
    "title": "As veias abertas da América Latina",
    "author": "Eduardo Galeano",
    "imageUrl": "https://www.lpm.com.br/livros/Imagens/as_veias_abertas_da_america_latina_14x21_9788525420695_g.jpg",
    "href": "https://link.amazon/B0apgIkKJ",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "previsivelmente-irracional",
    "title": "Previsivelmente irracional",
    "author": "Dan Ariely",
    "imageUrl": "https://m.media-amazon.com/images/I/81cbXYZBbTL._SL1500_.jpg",
    "href": "https://amzn.to/3ElLzmU",
    "sourceCommit": "1b75695",
    "category": "Ideias e sociedade"
  },
  {
    "id": "domain-driven-design",
    "title": "Domain-Driven Design",
    "author": "Eric Evans",
    "imageUrl": "https://m.media-amazon.com/images/I/61aIS4n2jZL._SL1000_.jpg",
    "href": "https://amzn.to/3Oup6WF",
    "sourceCommit": "1b75695",
    "category": "Tecnologia"
  },
  {
    "id": "codigo-a-vida-secreta-dos-computadores",
    "title": "Código: A Vida Secreta dos Computadores",
    "author": "Charles Petzold",
    "imageUrl": "https://m.media-amazon.com/images/I/51EQYgFpYtL._SL1359_.jpg",
    "href": "https://amzn.to/4iAM8Zm",
    "sourceCommit": "1b75695",
    "category": "Tecnologia"
  },
  {
    "id": "a-startup-enxuta",
    "title": "A startup enxuta",
    "author": "Eric Ries",
    "imageUrl": "https://m.media-amazon.com/images/I/71KJRfm0pGL._SL1500_.jpg",
    "href": "https://amzn.to/3CUvF2r",
    "sourceCommit": "1b75695",
    "category": "Negócios"
  },
  {
    "id": "a-morte-de-ivan-ilitch",
    "title": "A morte de Ivan Ilitch",
    "author": "Lev Tolstoi",
    "imageUrl": "https://m.media-amazon.com/images/I/61zgVBVoqqL._SL1500_.jpg",
    "href": "https://amzn.to/4ivwC0K",
    "sourceCommit": "1b75695",
    "category": "Literatura"
  },
  {
    "id": "de-zero-a-um",
    "title": "De zero a um",
    "author": "Peter Thiel",
    "imageUrl": "https://m.media-amazon.com/images/I/71nURqHifwL._SL1500_.jpg",
    "href": "https://amzn.to/4hHGgfX",
    "sourceCommit": "1b75695",
    "category": "Negócios"
  },
  {
    "id": "as-seis-licoes",
    "title": "As seis lições",
    "author": "Ludwig von Mises",
    "imageUrl": "https://m.media-amazon.com/images/I/71M-fsD472L._SL1500_.jpg",
    "href": "https://amzn.to/3X2A5LD",
    "sourceCommit": "e1002ae",
    "category": "Ideias e sociedade"
  },
  {
    "id": "traction-how-any-startup-can-achieve-explosive-customer-growth",
    "title": "Traction: How Any Startup Can Achieve Explosive Customer Growth",
    "author": "Gabriel Weinberg",
    "imageUrl": "https://m.media-amazon.com/images/I/81zyjfthhcL._SL1500_.jpg",
    "href": "https://amzn.to/4e7gWOo",
    "sourceCommit": "e1002ae",
    "category": "Negócios"
  },
  {
    "id": "originais",
    "title": "Originais",
    "author": "Adam Grant",
    "imageUrl": "https://m.media-amazon.com/images/I/810b-Dg3SfL._SL1500_.jpg",
    "href": "https://amzn.to/40IU4BB",
    "sourceCommit": "eb74e42",
    "category": "Ideias e sociedade"
  },
  {
    "id": "como-fazer-amigos-e-influenciar-pessoas",
    "title": "Como fazer amigos e influenciar pessoas",
    "author": "Dale Carnegie",
    "imageUrl": "https://m.media-amazon.com/images/I/71x-i7sKSvL._SL1500_.jpg",
    "href": "https://amzn.to/4jFaeCY",
    "sourceCommit": "eb74e42",
    "category": "Ideias e sociedade"
  },
  {
    "id": "dotcom-secrets",
    "title": "Dotcom Secrets",
    "author": "Russell Brunson",
    "imageUrl": "https://m.media-amazon.com/images/I/81OtGeBZ5BL._SL1500_.jpg",
    "href": "https://amzn.to/487lToK",
    "sourceCommit": "7ac8416",
    "category": "Negócios"
  },
  {
    "id": "o-ato-criativo",
    "title": "O ato criativo",
    "author": "Rick Rubin",
    "imageUrl": "https://m.media-amazon.com/images/I/91uvoWVqhuL._SL1500_.jpg",
    "href": "https://amzn.to/4id0CP6",
    "sourceCommit": "7ac8416",
    "category": "Ideias e sociedade"
  },
  {
    "id": "entendendo-algoritmos",
    "title": "Entendendo Algoritmos",
    "author": "Aditya Y. Bhargava",
    "imageUrl": "https://m.media-amazon.com/images/I/71Vkg7GfPFL._SL1296_.jpg",
    "href": "https://amzn.to/3CTKTV5",
    "sourceCommit": "7ac8416",
    "category": "Tecnologia"
  },
  {
    "id": "how-to-write-copy-that-sells",
    "title": "How to Write Copy That Sells",
    "author": "Ray Edwards",
    "imageUrl": "https://taxco-bucket.s3.us-east-2.amazonaws.com/default/books/how-to-write-copy.png",
    "href": "https://amzn.to/4eyLoRN",
    "sourceCommit": "f4b8d35",
    "category": "Negócios"
  },
  {
    "id": "the-best-story-wins",
    "title": "The Best Story Wins",
    "author": "Matthew Luhn",
    "imageUrl": "https://m.media-amazon.com/images/I/7148pdpPhJL._SL1500_.jpg",
    "href": "https://amzn.to/3A11yor",
    "sourceCommit": "5a05140",
    "category": "Negócios"
  },
  {
    "id": "guia-do-mochileiro-das-galaxias",
    "title": "Guia do Mochileiro das Galáxias",
    "author": "Douglas Adams",
    "imageUrl": "https://m.media-amazon.com/images/I/81s2iRXDDSL._SL1500_.jpg",
    "href": "https://amzn.to/3T4Iv2Q",
    "sourceCommit": "bff6567",
    "category": "Literatura"
  },
  {
    "id": "mostre-seu-trabalho",
    "title": "Mostre seu trabalho!",
    "author": "Austin Kleon",
    "imageUrl": "https://m.media-amazon.com/images/I/71vKQ7MJm-L._SL1500_.jpg",
    "href": "https://amzn.to/4dUwGF4",
    "sourceCommit": "bff6567",
    "category": "Ideias e sociedade"
  },
  {
    "id": "the-millionaire-fastlane",
    "title": "The Millionaire Fastlane",
    "author": "M. J. DeMarco",
    "imageUrl": "https://m.media-amazon.com/images/I/616BYPbOCyL._SL1500_.jpg",
    "href": "https://amzn.to/3YEnpvW",
    "sourceCommit": "a6e3fa9",
    "category": "Negócios"
  },
  {
    "id": "design-patterns",
    "title": "Design Patterns",
    "author": "Erich Gamma",
    "imageUrl": "/books/design-patterns.webp",
    "href": "https://amzn.to/4cJj7H9",
    "sourceCommit": "a6e3fa9",
    "category": "Tecnologia"
  },
  {
    "id": "how-to-take-smart-notes",
    "title": "How to take smart notes",
    "author": "Sönke Ahrens",
    "imageUrl": "https://m.media-amazon.com/images/I/71nRKaywvrL._SL1500_.jpg",
    "href": "https://amzn.to/3SLvw5W",
    "sourceCommit": "9556270",
    "category": "Ideias e sociedade"
  },
  {
    "id": "programador-pragmatico",
    "title": "Programador Pragmático",
    "author": "Andrew Hunt",
    "imageUrl": "https://m.media-amazon.com/images/I/61ztlXgCmpL._SL1500_.jpg",
    "href": "https://amzn.to/3T6fELP",
    "sourceCommit": "578db98",
    "category": "Tecnologia"
  },
  {
    "id": "codigo-limpo",
    "title": "Código Limpo",
    "author": "Robert C. Martin",
    "imageUrl": "https://m.media-amazon.com/images/I/51E2055ZGUL._SL1000_.jpg",
    "href": "https://amzn.to/4dkt3bb",
    "sourceCommit": "578db98",
    "category": "Tecnologia"
  },
  {
    "id": "12-rules-for-life",
    "title": "12 Rules for Life",
    "author": "Jordan Peterson",
    "imageUrl": "https://images-na.ssl-images-amazon.com/images/I/71YYF%2B1ZGSL.jpg",
    "href": "https://a.co/d/cpErzB2",
    "sourceCommit": "151faed",
    "category": "Ideias e sociedade"
  },
  {
    "id": "i-robot",
    "title": "I, Robot",
    "author": "Isaac Asimov",
    "imageUrl": "/books/i-robot.webp",
    "href": "https://a.co/d/eAjBaLp",
    "sourceCommit": "151faed",
    "category": "Literatura"
  },
  {
    "id": "sapiens",
    "title": "Sapiens",
    "author": "Yuval Harari",
    "imageUrl": "https://media.s-bol.com/36zOVvQ41qzx/831x1200.jpg",
    "href": "https://a.co/d/9rdOTjt",
    "sourceCommit": "151faed",
    "category": "Ideias e sociedade"
  },
  {
    "id": "l-etranger",
    "title": "L'Étranger",
    "author": "Albert Camus",
    "imageUrl": "https://i.pinimg.com/originals/6f/fa/4e/6ffa4ecd1931e36640110d801f4e8483.jpg",
    "href": "https://a.co/d/b883Z8D",
    "sourceCommit": "0755ca5",
    "category": "Literatura"
  },
  {
    "id": "sobrevivendo-no-inferno",
    "title": "Sobrevivendo no Inferno",
    "author": "Racionais",
    "imageUrl": "https://img.travessa.com.br/livro/GR/61/61a2d994-da97-4ec5-89dc-1ef959d840cb.jpg",
    "href": "https://a.co/d/2b2vOq9",
    "sourceCommit": "0755ca5",
    "category": "Literatura"
  },
  {
    "id": "brave-new-world",
    "title": "Brave new world",
    "author": "Aldous Huxley",
    "imageUrl": "https://1.bp.blogspot.com/-VKwWtOtDJ08/UGhCP917HrI/AAAAAAAAATM/7Hpd2RlO5-M/s1600/Brave+new+world.jpg",
    "href": "https://a.co/d/7pkSXF1",
    "sourceCommit": "269f802",
    "category": "Literatura"
  },

];
