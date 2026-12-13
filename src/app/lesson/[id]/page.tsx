import { notFound } from "next/navigation";
import { getChannelLessons } from "@/lib/youtube";
import { TRACKS } from "@/data/lessons";
import { LessonPlayer } from "@/components/LessonPlayer";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ playlist?: string }>;
}) {
  const { id } = await params;
  const { playlist } = await searchParams;
  const { lessons, playlists, channel } = await getChannelLessons();
  const lesson = lessons.find((l) => l.id === id);

  if (!lesson) {
    notFound();
  }

  return (
    <LessonPlayer
      key={`${lesson.id}-${playlist ?? ""}`}
      lesson={lesson}
      allLessons={lessons}
      playlists={playlists}
      activePlaylistId={playlist ?? null}
      tracks={TRACKS}
      channel={channel}
    />
  );
}
