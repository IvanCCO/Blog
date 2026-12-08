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
    "id": "o-almanaque-de-naval-ravikant",
    "title": "O Almanaque de Naval Ravikant",
    "author": "Eric Jorgenson",
    "imageUrl": "/books/o-almanaque-de-naval-ravikant.webp",
    "href": "https://link.amazon/B0hXidO6U",
    "sourceCommit": "user-request-2026-12-08",
    "category": "Negócios"
  },
  {
    "id": "aprendizagem-autorregulada",
    "title": "Aprendizagem Autorregulada",
    "author": "Evely Boruchovitch; Maria Aparecida Mezzalira Gomes",
    "imageUrl": "/books/aprendizagem-autorregulada.webp",
    "href": "https://link.amazon/B0eAoWotq",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "brasil-uma-biografia",
    "title": "Brasil: uma biografia",
    "author": "Lilia Moritz Schwarcz; Heloisa Murgel Starling",
    "imageUrl": "/books/brasil-uma-biografia.webp",
    "href": "https://link.amazon/B0iNF4MuL",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "a-interacao-da-cor",
    "title": "A interação da cor",
    "author": "Josef Albers",
    "imageUrl": "/books/a-interacao-da-cor.webp",
    "href": "https://link.amazon/B0dTFVTwv",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "sidarta",
    "title": "Sidarta",
    "author": "Hermann Hesse",
    "imageUrl": "/books/sidarta.webp",
    "href": "https://link.amazon/B03zPYMoc",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Literatura"
  },
  {
    "id": "o-mito-de-sisifo",
    "title": "O mito de Sísifo",
    "author": "Albert Camus",
    "imageUrl": "/books/o-mito-de-sisifo.webp",
    "href": "https://link.amazon/B0ghKSynW",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "the-elements-of-typographic-style",
    "title": "The Elements of Typographic Style",
    "author": "Robert Bringhurst",
    "imageUrl": "/books/the-elements-of-typographic-style.webp",
    "href": "https://link.amazon/B013kyzbt",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Tecnologia"
  },
  {
    "id": "um-preco-muito-alto",
    "title": "Um preço muito alto",
    "author": "Carl Hart",
    "imageUrl": "/books/um-preco-muito-alto.webp",
    "href": "https://link.amazon/B050ewEbO",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "capitaes-da-areia",
    "title": "Capitães da Areia",
    "author": "Jorge Amado",
    "imageUrl": "/books/capitaes-da-areia.webp",
    "href": "https://link.amazon/B0bQEIIJH",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Literatura"
  },
  {
    "id": "a-regra-e-nao-ter-regras",
    "title": "A regra é não ter regras",
    "author": "Reed Hastings; Erin Meyer",
    "imageUrl": "/books/a-regra-e-nao-ter-regras.webp",
    "href": "https://link.amazon/B02DjyuNZ",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Negócios"
  },
  {
    "id": "as-veias-abertas-da-america-latina",
    "title": "As veias abertas da América Latina",
    "author": "Eduardo Galeano",
    "imageUrl": "/books/as-veias-abertas-da-america-latina.webp",
    "href": "https://link.amazon/B0apgIkKJ",
    "sourceCommit": "user-request-2026-12-07",
    "category": "Ideias e sociedade"
  },
  {
    "id": "previsivelmente-irracional",
    "title": "Previsivelmente irracional",
    "author": "Dan Ariely",
    "imageUrl": "/books/previsivelmente-irracional.webp",
    "href": "https://amzn.to/3ElLzmU",
    "sourceCommit": "1b75695",
    "category": "Ideias e sociedade"
  },
  {
    "id": "domain-driven-design",
    "title": "Domain-Driven Design",
    "author": "Eric Evans",
    "imageUrl": "/books/domain-driven-design.webp",
    "href": "https://amzn.to/3Oup6WF",
    "sourceCommit": "1b75695",
    "category": "Tecnologia"
  },
  {
    "id": "codigo-a-vida-secreta-dos-computadores",
    "title": "Código: A Vida Secreta dos Computadores",
    "author": "Charles Petzold",
    "imageUrl": "/books/codigo-a-vida-secreta-dos-computadores.webp",
    "href": "https://amzn.to/4iAM8Zm",
    "sourceCommit": "1b75695",
    "category": "Tecnologia"
  },
  {
    "id": "a-startup-enxuta",
    "title": "A startup enxuta",
    "author": "Eric Ries",
    "imageUrl": "/books/a-startup-enxuta.webp",
    "href": "https://amzn.to/3CUvF2r",
    "sourceCommit": "1b75695",
    "category": "Negócios"
  },
  {
    "id": "a-morte-de-ivan-ilitch",
    "title": "A morte de Ivan Ilitch",
    "author": "Lev Tolstoi",
    "imageUrl": "/books/a-morte-de-ivan-ilitch.webp",
    "href": "https://amzn.to/4ivwC0K",
    "sourceCommit": "1b75695",
    "category": "Literatura"
  },
  {
    "id": "de-zero-a-um",
    "title": "De zero a um",
    "author": "Peter Thiel",
    "imageUrl": "/books/de-zero-a-um.webp",
    "href": "https://amzn.to/4hHGgfX",
    "sourceCommit": "1b75695",
    "category": "Negócios"
  },
  {
    "id": "as-seis-licoes",
    "title": "As seis lições",
    "author": "Ludwig von Mises",
    "imageUrl": "/books/as-seis-licoes.webp",
    "href": "https://amzn.to/3X2A5LD",
    "sourceCommit": "e1002ae",
    "category": "Ideias e sociedade"
  },
  {
    "id": "traction-how-any-startup-can-achieve-explosive-customer-growth",
    "title": "Traction: How Any Startup Can Achieve Explosive Customer Growth",
    "author": "Gabriel Weinberg",
    "imageUrl": "/books/traction-how-any-startup-can-achieve-explosive-customer-growth.webp",
    "href": "https://amzn.to/4e7gWOo",
    "sourceCommit": "e1002ae",
    "category": "Negócios"
  },
  {
    "id": "originais",
    "title": "Originais",
    "author": "Adam Grant",
    "imageUrl": "/books/originais.webp",
    "href": "https://amzn.to/40IU4BB",
    "sourceCommit": "eb74e42",
    "category": "Ideias e sociedade"
  },
  {
    "id": "como-fazer-amigos-e-influenciar-pessoas",
    "title": "Como fazer amigos e influenciar pessoas",
    "author": "Dale Carnegie",
    "imageUrl": "/books/como-fazer-amigos-e-influenciar-pessoas.webp",
    "href": "https://amzn.to/4jFaeCY",
    "sourceCommit": "eb74e42",
    "category": "Ideias e sociedade"
  },
  {
    "id": "dotcom-secrets",
    "title": "Dotcom Secrets",
    "author": "Russell Brunson",
    "imageUrl": "/books/dotcom-secrets.webp",
    "href": "https://amzn.to/487lToK",
    "sourceCommit": "7ac8416",
    "category": "Negócios"
  },
  {
    "id": "o-ato-criativo",
    "title": "O ato criativo",
    "author": "Rick Rubin",
    "imageUrl": "/books/o-ato-criativo.webp",
    "href": "https://amzn.to/4id0CP6",
    "sourceCommit": "7ac8416",
    "category": "Ideias e sociedade"
  },
  {
    "id": "entendendo-algoritmos",
    "title": "Entendendo Algoritmos",
    "author": "Aditya Y. Bhargava",
    "imageUrl": "/books/entendendo-algoritmos.webp",
    "href": "https://amzn.to/3CTKTV5",
    "sourceCommit": "7ac8416",
    "category": "Tecnologia"
  },
  {
    "id": "how-to-write-copy-that-sells",
    "title": "How to Write Copy That Sells",
    "author": "Ray Edwards",
    "imageUrl": "/books/how-to-write-copy-that-sells.webp",
    "href": "https://amzn.to/4eyLoRN",
    "sourceCommit": "f4b8d35",
    "category": "Negócios"
  },
  {
    "id": "the-best-story-wins",
    "title": "The Best Story Wins",
    "author": "Matthew Luhn",
    "imageUrl": "/books/the-best-story-wins.webp",
    "href": "https://amzn.to/3A11yor",
    "sourceCommit": "5a05140",
    "category": "Negócios"
  },
  {
    "id": "guia-do-mochileiro-das-galaxias",
    "title": "Guia do Mochileiro das Galáxias",
    "author": "Douglas Adams",
    "imageUrl": "/books/guia-do-mochileiro-das-galaxias.webp",
    "href": "https://amzn.to/3T4Iv2Q",
    "sourceCommit": "bff6567",
    "category": "Literatura"
  },
  {
    "id": "mostre-seu-trabalho",
    "title": "Mostre seu trabalho!",
    "author": "Austin Kleon",
    "imageUrl": "/books/mostre-seu-trabalho.webp",
    "href": "https://amzn.to/4dUwGF4",
    "sourceCommit": "bff6567",
    "category": "Ideias e sociedade"
  },
  {
    "id": "the-millionaire-fastlane",
    "title": "The Millionaire Fastlane",
    "author": "M. J. DeMarco",
    "imageUrl": "/books/the-millionaire-fastlane.webp",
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
    "imageUrl": "/books/how-to-take-smart-notes.webp",
    "href": "https://amzn.to/3SLvw5W",
    "sourceCommit": "9556270",
    "category": "Ideias e sociedade"
  },
  {
    "id": "programador-pragmatico",
    "title": "Programador Pragmático",
    "author": "Andrew Hunt",
    "imageUrl": "/books/programador-pragmatico.webp",
    "href": "https://amzn.to/3T6fELP",
    "sourceCommit": "578db98",
    "category": "Tecnologia"
  },
  {
    "id": "codigo-limpo",
    "title": "Código Limpo",
    "author": "Robert C. Martin",
    "imageUrl": "/books/codigo-limpo.webp",
    "href": "https://amzn.to/4dkt3bb",
    "sourceCommit": "578db98",
    "category": "Tecnologia"
  },
  {
    "id": "12-rules-for-life",
    "title": "12 Rules for Life",
    "author": "Jordan Peterson",
    "imageUrl": "/books/12-rules-for-life.webp",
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
    "imageUrl": "/books/sapiens.webp",
    "href": "https://a.co/d/9rdOTjt",
    "sourceCommit": "151faed",
    "category": "Ideias e sociedade"
  },
  {
    "id": "l-etranger",
    "title": "L'Étranger",
    "author": "Albert Camus",
    "imageUrl": "/books/l-etranger.webp",
    "href": "https://a.co/d/b883Z8D",
    "sourceCommit": "0755ca5",
    "category": "Literatura"
  },
  {
    "id": "sobrevivendo-no-inferno",
    "title": "Sobrevivendo no Inferno",
    "author": "Racionais",
    "imageUrl": "/books/sobrevivendo-no-inferno.webp",
    "href": "https://a.co/d/2b2vOq9",
    "sourceCommit": "0755ca5",
    "category": "Literatura"
  },
  {
    "id": "brave-new-world",
    "title": "Brave new world",
    "author": "Aldous Huxley",
    "imageUrl": "/books/brave-new-world.webp",
    "href": "https://a.co/d/7pkSXF1",
    "sourceCommit": "269f802",
    "category": "Literatura"
  },

];
