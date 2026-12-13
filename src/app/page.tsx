import { getChannelLessons } from "@/lib/youtube";
import { TRACKS } from "@/data/lessons";
import { LearningDashboard } from "@/components/LearningDashboard";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const { lessons, playlists, channel } = await getChannelLessons();
  const initialStatus =
    status === "bookmarked" || status === "completed" || status === "todo"
      ? status
      : "all";

  return (
    <LearningDashboard
      initialLessons={lessons}
      initialPlaylists={playlists}
      tracks={TRACKS}
      initialChannel={channel}
      initialStatusFilter={initialStatus}
    />
  );
}
