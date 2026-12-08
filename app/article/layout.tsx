import { Providers } from "@/app/providers";

// Chakra UI só é carregado nas rotas que ainda usam seus componentes.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
