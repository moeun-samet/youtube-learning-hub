import { getChannelLessons } from "@/lib/youtube";
import { TRACKS } from "@/data/lessons";
import { LearningDashboard } from "@/components/LearningDashboard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { lessons, playlists, channel } = await getChannelLessons();

  return (
    <LearningDashboard
      initialLessons={lessons}
      initialPlaylists={playlists}
      tracks={TRACKS}
      initialChannel={channel}
    />
  );
}
