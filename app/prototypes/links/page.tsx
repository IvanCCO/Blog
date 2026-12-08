import { getPostListData } from "@/app/cache";
import { PrototypeHarness } from "./prototype-harness";

export const metadata = { title: "Laboratório de links · Ivan Freire", robots: { index: false, follow: false } };

export default async function Page() {
  const posts = await getPostListData();
  const cards = posts.map(({ _id, title, description, tag, createdAt, url, imageUrl, imageAlt }) => ({
    _id, title, description, tag, createdAt, url, imageUrl, imageAlt,
  }));
  return <PrototypeHarness posts={cards} />;
}
