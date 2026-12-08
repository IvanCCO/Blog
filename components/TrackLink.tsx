"use client";

import type { ReactNode } from "react";
import type { Track } from "@/app/_data/music";
import { ActionLink } from "./ActionLink";
import { playTrack, useNowPlaying } from "./MusicCard/playerBus";

/** ActionLink que toca um trecho no MusicCard e fica aceso enquanto essa música toca. */
export function TrackLink({ track, accent, icon, children }: { track: Track; accent: string; icon?: ReactNode; children: ReactNode }) {
  const now = useNowPlaying();
  const active = now.playing && now.id === track.id;
  return (
    <ActionLink
      accent={accent}
      active={active}
      icon={icon}
      title={`Tocar “${track.title}” — ${track.artist}`}
      onAction={() => playTrack(track.id)}
    >
      {children}
    </ActionLink>
  );
}
