export type TrackId =
  | "backend"
  | "devops-code"
  | "cloud-tools"
  | "office-basics";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface YouTubePlaylist {
  id: string;
  title: string;
  videoCountText: string;
  thumbnail: string;
  videoIds: string[];
  url: string;
  isMusicPlaylist?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  trackId: TrackId;
  level: Difficulty;
  duration?: string;
  publishedAt: string;
  thumbnail: string;
  summaryKm: string;
  summaryEn: string;
  keyTopics: string[];
  quiz?: QuizQuestion[];
  playlistIds?: string[];
  isFromPlaylist?: string;
  isLiveSynced?: boolean;
}

export interface Track {
  id: TrackId;
  titleKm: string;
  titleEn: string;
  descriptionKm: string;
  descriptionEn: string;
  accent: string;
  badgeText: string;
}

export interface ChannelInfo {
  name: string;
  handle: string;
  channelId: string;
  url: string;
  avatar: string;
  lastSyncedAt: string;
  syncSource: "live" | "cached";
}
