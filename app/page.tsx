import { getPostListData } from "./cache";
import Home from "./Home";

export default async function Page() {
  const postData = await getPostListData();
  const cards = postData.map(({ _id, title, description, tag, createdAt, url, imageUrl, imageAlt }) => ({
    _id, title, description, tag, createdAt, url, imageUrl, imageAlt,
  }));
  return <Home postsListData={cards} />;
}
