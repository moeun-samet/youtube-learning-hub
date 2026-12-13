import {
  CHANNEL_CONFIG,
  CURATED_LESSONS,
  NON_LESSON_VIDEO_IDS,
  inferTrackFromTitle,
} from "@/data/lessons";
import { ChannelInfo, Lesson, YouTubePlaylist } from "@/types/learning";

interface RssVideoEntry {
  id: string;
  title: string;
  published: string;
  description: string;
}

interface ScrapedVideoMeta {
  id: string;
  title: string;
  duration?: string;
  thumbnail?: string;
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseRssEntries(xml: string): RssVideoEntry[] {
  const entries: RssVideoEntry[] = [];
  const matches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);
  for (const match of matches) {
    const block = match[1];
    const getTag = (tag: string) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
      return m ? decodeXmlEntities(m[1].trim()) : "";
    };
    const id = getTag("yt:videoId");
    const title = getTag("title");
    const published = getTag("published");
    const description = getTag("media:description");
    if (id && title) {
      entries.push({ id, title, published, description });
    }
  }
  return entries;
}

function looksLikeSong(title: string): boolean {
  const t = title.toLowerCase();
  return (
    t.includes("speed up song") ||
    t.includes("lyrics") ||
    t.includes("(song") ||
    t.includes("v9.17")
  );
}

function isMusicPlaylistTitle(title: string): boolean {
  const t = title.trim().toLowerCase();
  return t === "songs" || t === "music" || t === "song";
}

function extractYtInitialData(html: string): Record<string, unknown> | null {
  const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(
  url: string,
  fetchOptions: RequestInit & { next?: { revalidate: number } }
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        ...(fetchOptions.headers ?? {}),
      },
    });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function parseChannelPlaylistsFromHtml(html: string): YouTubePlaylist[] {
  const data = extractYtInitialData(html) as any;
  if (!data) return [];

  const tabs = data?.contents?.twoColumnBrowseResultsRenderer?.tabs ?? [];
  const plTab = tabs.find(
    (t: any) => t?.tabRenderer?.title === "Playlists"
  );
  const items =
    plTab?.tabRenderer?.content?.sectionListRenderer?.contents?.[0]
      ?.itemSectionRenderer?.contents?.[0]?.gridRenderer?.items ?? [];

  const playlists: YouTubePlaylist[] = [];
  for (const item of items) {
    const lvm = item?.lockupViewModel;
    if (!lvm?.contentId) continue;

    const id = String(lvm.contentId);
    const title = String(
      lvm?.metadata?.lockupMetadataViewModel?.title?.content ?? ""
    ).trim();
    const badges =
      lvm?.contentImage?.collectionThumbnailViewModel?.primaryThumbnail
        ?.thumbnailViewModel?.overlays?.[0]?.thumbnailOverlayBadgeViewModel
        ?.thumbnailBadges ?? [];
    const videoCountText = String(
      badges?.[0]?.thumbnailBadgeViewModel?.text ?? ""
    );
    const sources =
      lvm?.contentImage?.collectionThumbnailViewModel?.primaryThumbnail
        ?.thumbnailViewModel?.image?.sources ?? [];
    const thumbnail = String(
      sources?.[sources.length - 1]?.url ?? ""
    );

    if (!title) continue;
    playlists.push({
      id,
      title,
      videoCountText,
      thumbnail,
      videoIds: [],
      url: `https://www.youtube.com/playlist?list=${id}`,
      isMusicPlaylist: isMusicPlaylistTitle(title),
    });
  }
  return playlists;
}

function parseChannelVideosFromHtml(html: string): ScrapedVideoMeta[] {
  const data = extractYtInitialData(html) as any;
  if (!data) return [];

  const tabs = data?.contents?.twoColumnBrowseResultsRenderer?.tabs ?? [];
  const videosTab = tabs.find((t: any) => t?.tabRenderer?.title === "Videos");
  const contents =
    videosTab?.tabRenderer?.content?.richGridRenderer?.contents ?? [];

  const result: ScrapedVideoMeta[] = [];
  for (const c of contents) {
    const lvm = c?.richItemRenderer?.content?.lockupViewModel;
    if (!lvm?.contentId) continue;

    const id = String(lvm.contentId);
    const title = String(
      lvm?.metadata?.lockupMetadataViewModel?.title?.content ?? ""
    ).trim();
    const overlays = lvm?.contentImage?.thumbnailViewModel?.overlays ?? [];
    let duration = "";
    for (const o of overlays) {
      const badges = o?.thumbnailBottomOverlayViewModel?.badges ?? [];
      for (const b of badges) {
        if (b?.thumbnailBadgeViewModel?.text) {
          duration = String(b.thumbnailBadgeViewModel.text);
        }
      }
    }
    const sources = lvm?.contentImage?.thumbnailViewModel?.image?.sources ?? [];
    const thumbnail = String(
      sources?.[sources.length - 1]?.url ??
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
    );

    result.push({ id, title, duration, thumbnail });
  }
  return result;
}
/* eslint-enable @typescript-eslint/no-explicit-any */

const FALLBACK_PLAYLISTS: YouTubePlaylist[] = [
  {
    id: CHANNEL_CONFIG.playlistIds.python,
    title: "python",
    videoCountText: "1 video",
    thumbnail: "https://i.ytimg.com/vi/L117H_9iOJo/hqdefault.jpg",
    videoIds: ["L117H_9iOJo"],
    url: `https://www.youtube.com/playlist?list=${CHANNEL_CONFIG.playlistIds.python}`,
  },
  {
    id: CHANNEL_CONFIG.playlistIds.lessons,
    title: "មេរៀន",
    videoCountText: "13 videos",
    thumbnail: "https://i.ytimg.com/vi/2FjV1Iu1s2g/hqdefault.jpg",
    videoIds: CURATED_LESSONS.filter((l) => l.isFromPlaylist === "មេរៀន").map(
      (l) => l.id
    ),
    url: `https://www.youtube.com/playlist?list=${CHANNEL_CONFIG.playlistIds.lessons}`,
  },
];

export async function getChannelLessons(forceRefresh = false): Promise<{
  lessons: Lesson[];
  playlists: YouTubePlaylist[];
  channel: ChannelInfo;
}> {
  const curatedMap = new Map(
    CURATED_LESSONS.map((l) => [
      l.id,
      { ...l, playlistIds: l.playlistIds ? [...l.playlistIds] : [] },
    ])
  );

  const fetchOptions: RequestInit & { next?: { revalidate: number } } =
    forceRefresh ? { cache: "no-store" } : { next: { revalidate: 60 } };

  let syncSource: "live" | "cached" = "cached";
  let playlists: YouTubePlaylist[] = FALLBACK_PLAYLISTS.map((p) => ({
    ...p,
    videoIds: [...p.videoIds],
  }));

  try {
    // 1. Fetch channel RSS, channel videos page, and channel playlists page in parallel
    const [channelRssXml, videosHtml, playlistsHtml] = await Promise.all([
      fetchWithTimeout(
        `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_CONFIG.channelId}`,
        fetchOptions
      ),
      fetchWithTimeout(
        `https://www.youtube.com/${CHANNEL_CONFIG.handle}/videos`,
        fetchOptions
      ),
      fetchWithTimeout(
        `https://www.youtube.com/${CHANNEL_CONFIG.handle}/playlists`,
        fetchOptions
      ),
    ]);

    const scrapedVideos = videosHtml ? parseChannelVideosFromHtml(videosHtml) : [];
    const scrapedVideoMap = new Map(scrapedVideos.map((v) => [v.id, v]));

    // 2. Discover all public playlists dynamically (keep educational playlists)
    const discoveredPlaylists = playlistsHtml
      ? parseChannelPlaylistsFromHtml(playlistsHtml).filter(
          (p) => !p.isMusicPlaylist
        )
      : [];

    if (discoveredPlaylists.length > 0) {
      playlists = discoveredPlaylists;
    }

    // 3. Fetch RSS for every discovered playlist so all playlist videos are included & ordered
    const playlistRssResults = await Promise.all(
      playlists.map(async (pl) => {
        const xml = await fetchWithTimeout(
          `https://www.youtube.com/feeds/videos.xml?playlist_id=${pl.id}`,
          fetchOptions
        );
        return { playlist: pl, entries: xml ? parseRssEntries(xml) : [] };
      })
    );

    if (channelRssXml || scrapedVideos.length > 0 || discoveredPlaylists.length > 0) {
      syncSource = "live";
    }

    // Helper to merge a discovered video into curatedMap
    const upsertVideo = (
      id: string,
      title: string,
      published?: string,
      description?: string,
      playlist?: YouTubePlaylist
    ) => {
      if (NON_LESSON_VIDEO_IDS.has(id) || looksLikeSong(title)) {
        return false;
      }

      const meta = scrapedVideoMap.get(id);
      const existing = curatedMap.get(id);
      if (existing) {
        const nextPlaylistIds = new Set(existing.playlistIds ?? []);
        if (playlist) nextPlaylistIds.add(playlist.id);
        curatedMap.set(id, {
          ...existing,
          title: title || existing.title,
          duration: meta?.duration || existing.duration,
          publishedAt: published || existing.publishedAt,
          playlistIds: Array.from(nextPlaylistIds),
          isFromPlaylist: playlist ? playlist.title : existing.isFromPlaylist,
        });
        return true;
      }

      curatedMap.set(id, {
        id,
        title: title || meta?.title || "Untitled Lesson",
        trackId: inferTrackFromTitle(title || meta?.title || ""),
        level: "Beginner",
        duration: meta?.duration || undefined,
        publishedAt: published || new Date().toISOString(),
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        summaryKm:
          description ||
          `មេរៀនវីដេអូថ្មីពីឆានែល SAMET៖ ${title || meta?.title || ""}`,
        summaryEn:
          description ||
          `New public video synced automatically from SAMET YouTube channel: ${title || meta?.title || ""}`,
        keyTopics: [playlist ? playlist.title : "YouTube Sync", "Video Lesson"],
        playlistIds: playlist ? [playlist.id] : [],
        isFromPlaylist: playlist?.title,
        isLiveSynced: true,
      });
      return true;
    };

    // 4. Process channel RSS entries (latest 15 public uploads)
    if (channelRssXml) {
      for (const entry of parseRssEntries(channelRssXml)) {
        upsertVideo(entry.id, entry.title, entry.published, entry.description);
      }
    }

    // 5. Process playlist RSS entries & populate playlist.videoIds
    for (const { playlist, entries } of playlistRssResults) {
      const ids: string[] = [];
      for (const entry of entries) {
        const kept = upsertVideo(
          entry.id,
          entry.title,
          entry.published,
          entry.description,
          playlist
        );
        if (kept) ids.push(entry.id);
      }
      if (ids.length > 0) {
        playlist.videoIds = ids;
        const firstLesson = curatedMap.get(ids[0]);
        if (!playlist.thumbnail && firstLesson) {
          playlist.thumbnail = firstLesson.thumbnail;
        }
      }
    }

    // 6. Also merge durations from scraped /videos page for any remaining curated videos
    for (const v of scrapedVideos) {
      if (curatedMap.has(v.id)) {
        const existing = curatedMap.get(v.id)!;
        if (!existing.duration && v.duration) {
          curatedMap.set(v.id, { ...existing, duration: v.duration });
        }
      }
    }
  } catch {
    syncSource = "cached";
  }

  const lessons = Array.from(curatedMap.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Ensure every playlist has valid videoIds matching lessons
  for (const pl of playlists) {
    if (pl.videoIds.length === 0) {
      pl.videoIds = lessons
        .filter(
          (l) =>
            l.playlistIds?.includes(pl.id) || l.isFromPlaylist === pl.title
        )
        .map((l) => l.id);
    }
  }

  return {
    lessons,
    playlists,
    channel: {
      name: CHANNEL_CONFIG.name,
      handle: CHANNEL_CONFIG.handle,
      channelId: CHANNEL_CONFIG.channelId,
      url: CHANNEL_CONFIG.url,
      avatar: CHANNEL_CONFIG.avatar,
      lastSyncedAt: new Date().toISOString(),
      syncSource,
    },
  };
}
