import { notFound } from "next/navigation";
import { clipSeconds, featured, tracks } from "@/app/_data/music";
import { accents } from "@/app/_data/palette";
import ClipEditor from "./ClipEditor";

export default function ClipsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <ClipEditor tracks={tracks} featured={featured} clipSeconds={clipSeconds} accent={accents.violet} />;
}
