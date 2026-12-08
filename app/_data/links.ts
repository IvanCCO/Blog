import type { LinkPreviewData } from "@/components/ui/hover-preview";

const img = (name: string) => `/previews/links/${name}.jpg`;

/** Previews dos links externos usados nos posts. A chave é a URL sem query, hash nem barra final. */
const previews: Record<string, LinkPreviewData> = {
  "https://amzn.to/4hYoS72": { title: "O almanaque de Naval Ravikant", description: "Guia de riqueza e felicidade, com as ideias de Naval Ravikant reunidas por Eric Jorgenson. É dele a ideia de fugir da competição, o tema deste texto." },
  "https://amzn.to/41q1RTl": { title: "De zero a um", description: "Peter Thiel sobre como construir o futuro e criar empresas que inovam de verdade.", image: img("de-zero-a-um") },
  "https://amzn.to/3BXC9MY": { title: "How to Take Smart Notes", description: "Sönke Ahrens apresenta o método Zettelkasten para escrever, pensar e aprender melhor.", image: img("smart-notes") },
  "https://amzn.to/3XQUZOh": { title: "The Millionaire Fastlane", description: "A Via Expressa dos Milionários, de MJ DeMarco. Só encontrei a versão em inglês.", image: img("millionaire-fastlane") },
  "https://amzn.to/4dQf10b": { title: "Kindle", description: "O leitor de livros digitais da Amazon, aquele que eu recomendo comprar." },
  "https://www.amazon.com.br/dp/0132350882": { title: "Código Limpo", description: "Robert C. Martin sobre como escrever código legível e fácil de manter.", image: img("codigo-limpo") },
  "https://en.wikipedia.org/wiki/Game_theory": { title: "Teoria dos Jogos", description: "O estudo matemático de decisões estratégicas, quando o resultado de cada um depende das escolhas dos outros." },
  "https://en.wikipedia.org/wiki/KISS_principle": { title: "Princípio KISS", description: "“Keep it simple, stupid”: sistemas funcionam melhor quando são mantidos simples." },
  "https://en.wikipedia.org/wiki/Zettelkasten": { title: "Zettelkasten", description: "Método de anotações interligadas, criado por Niklas Luhmann, para construir conhecimento ao longo do tempo.", image: img("zettelkasten") },
  "https://pt.wikipedia.org/wiki/Filosofia_do_suicídio": { title: "Filosofia do suicídio", description: "Verbete sobre como a filosofia discute a vida, a morte e o sentido de continuar." },
  "https://pt.wikipedia.org/wiki/Pálido_Ponto_Azul": { title: "Pálido Ponto Azul", description: "A foto da Terra tirada pela Voyager 1, a mais de 6 bilhões de km, que inspirou o texto de Carl Sagan.", image: img("pale-blue-dot") },
  "https://iflbrasil.com.br/jovem-sao-paulo": { title: "IFL Jovem São Paulo", description: "Programa do Instituto de Formação de Líderes que forma jovens para liderar e construir um país próspero e livre." },
  "https://www.ted.com": { title: "TED", description: "Organização sem fins lucrativos que divulga ideias que merecem ser espalhadas, em palestras de poucos minutos.", image: img("ted") },
  "https://www.linkedin.com/in/ivan-f-m-medeiros": { title: "Ivan Freire no LinkedIn", description: "Acompanhe por lá o andamento dos projetos e o que ando aprendendo." },
  "https://www.linkedin.com/in/daniel-muniz-silva": { title: "Daniel Muniz", description: "Perfil no LinkedIn de uma das pessoas que mais admiro." },
  "https://www.linkedin.com/posts/ivan-f-m-medeiros_já-sentiu-que-por-mais-que-você-fale-ninguém-activity-7320778479191371776-HPDW": { title: "Post no LinkedIn", description: "O post em que conto sobre o resultado da competição." },
  "https://medium.com": { title: "Medium", description: "Plataforma aberta para publicar e ler textos sobre qualquer assunto." },
  "http://figma.com": { title: "Figma", description: "Ferramenta colaborativa para desenhar interfaces e prototipar produtos.", color: "#c9b3ff" },
  "https://vercel.com": { title: "Vercel", description: "Plataforma para publicar aplicações web, criada pelos mesmos autores do Next.js.", image: img("vercel") },
  "https://ogp.me": { title: "Open Graph protocol", description: "Padrão que permite a qualquer página virar um objeto rico ao ser compartilhada em redes sociais." },
  "https://www.sqlshack.com/sql-server-reporting-services-architecture-and-component-topology": { title: "Arquitetura do SSRS", description: "Artigo sobre a arquitetura e os componentes do SQL Server Reporting Services, exemplo de renderização no servidor.", image: img("ssrs") },
  "https://prismic.io/blog/client-side-rendering": { title: "Client-side rendering (CSR)", description: "Como a renderização no navegador funciona, com prós, contras e quando usar.", image: img("csr") },
  "https://create-react-app.dev": { title: "Create React App", description: "Ferramenta que montava projetos React. Hoje está descontinuada em favor de frameworks como o Next.js.", image: img("cra") },
  "https://nextjs.org": { title: "Next.js", description: "O framework React da Vercel para criar aplicações web completas.", image: img("nextjs") },
  "https://github.com/IvanCCO/Blog": { title: "IvanCCO/Blog", description: "O código-fonte deste blog, aberto no GitHub.", image: img("github-blog") },
  "https://www.notion.so": { title: "Notion", description: "Espaço de trabalho para anotações, documentos e projetos.", image: img("notion") },
  "https://kindletwonotion.com": { title: "KindleTwoNotion", description: "Destaques e anotações do Kindle organizados no Notion.", image: "/previews/kindletwonotion.webp", icon: "/previews/kindletwonotion-icon.jpg", color: "#e9b977" },
};

const normalize = (url: string) => {
  try {
    const { origin, pathname } = new URL(url);
    return `${origin}${decodeURIComponent(pathname)}`.replace(/\/+$/, "");
  } catch {
    return url;
  }
};

const byUrl = new Map(Object.entries(previews).map(([url, data]) => [normalize(url), data]));

export const getLinkPreview = (href?: string) => (href ? byUrl.get(normalize(href)) : undefined);
