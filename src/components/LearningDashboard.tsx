"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  ListVideo,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  FileText,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import {
  ChannelInfo,
  Lesson,
  Track,
  TrackId,
  YouTubePlaylist,
} from "@/types/learning";
import { useLearningState } from "@/hooks/useLearningState";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav, MobileNavTab } from "@/components/MobileBottomNav";

export type StatusFilter = "all" | "todo" | "completed" | "bookmarked";

interface LearningDashboardProps {
  initialLessons: Lesson[];
  initialPlaylists: YouTubePlaylist[];
  tracks: Track[];
  initialChannel: ChannelInfo;
  initialStatusFilter?: StatusFilter;
}

export function LearningDashboard({
  initialLessons,
  initialPlaylists,
  tracks,
  initialChannel,
  initialStatusFilter = "all",
}: LearningDashboardProps) {
  const {
    completedIds,
    bookmarkedIds,
    notes,
    lastWatchedId,
    lang,
    theme,
    toggleComplete,
    toggleBookmark,
    setLang,
    toggleTheme,
  } = useLearningState();

  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [playlists, setPlaylists] = useState<YouTubePlaylist[]>(initialPlaylists);
  const [channel, setChannel] = useState<ChannelInfo>(initialChannel);
  const [selectedTrack, setSelectedTrack] = useState<TrackId | "all">("all");
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | "all">("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatusFilter);
  const [searchQuery, setSearchQuery] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [newSyncNotice, setNewSyncNotice] = useState<string | null>(null);
  const lastSyncRef = useRef<number>(0);
  const lessonCountRef = useRef<number>(initialLessons.length);
  const playlistCountRef = useRef<number>(initialPlaylists.length);
  const collectionsRef = useRef<HTMLElement | null>(null);
  const lessonsListRef = useRef<HTMLElement | null>(null);

  const isLight = theme === "light";

  const handleSyncYouTube = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/videos?refresh=1");
      if (res.ok) {
        const data = await res.json();
        let addedLessons = 0;
        let addedPlaylists = 0;
        if (Array.isArray(data.lessons)) {
          if (data.lessons.length > lessonCountRef.current) {
            addedLessons = data.lessons.length - lessonCountRef.current;
          }
          lessonCountRef.current = data.lessons.length;
          setLessons(data.lessons);
        }
        if (Array.isArray(data.playlists)) {
          if (data.playlists.length > playlistCountRef.current) {
            addedPlaylists = data.playlists.length - playlistCountRef.current;
          }
          playlistCountRef.current = data.playlists.length;
          setPlaylists(data.playlists);
        }
        if (addedLessons > 0 || addedPlaylists > 0) {
          setNewSyncNotice(`+${addedLessons + addedPlaylists}`);
        }
        if (data.channel) setChannel(data.channel);
        lastSyncRef.current = Date.now();
      }
    } finally {
      setSyncing(false);
    }
  }, []);

  // Automatically re-sync with YouTube on tab focus and every 60s while active
  useEffect(() => {
    if (lastSyncRef.current === 0) {
      lastSyncRef.current = Date.now();
    }
    const onFocusOrVisible = () => {
      if (document.visibilityState === "hidden") return;
      if (Date.now() - lastSyncRef.current > 30_000) {
        void handleSyncYouTube();
      }
    };
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void handleSyncYouTube();
      }
    }, 60_000);

    window.addEventListener("focus", onFocusOrVisible);
    document.addEventListener("visibilitychange", onFocusOrVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", onFocusOrVisible);
      document.removeEventListener("visibilitychange", onFocusOrVisible);
    };
  }, [handleSyncYouTube]);

  const trackMap = useMemo(
    () => new Map(tracks.map((t) => [t.id, t])),
    [tracks]
  );

  const lessonMap = useMemo(
    () => new Map(lessons.map((l) => [l.id, l])),
    [lessons]
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const latestUploadsPlaylist: YouTubePlaylist = useMemo(() => {
    const recent = lessons.slice(0, 10);
    return {
      id: "latest",
      title:
        lang === "km"
          ? "វីដេអូថ្មីៗទើប Upload"
          : "Latest Public Uploads",
      videoCountText: `${recent.length} ${lang === "km" ? "វីដេអូ" : "videos"}`,
      thumbnail: recent[0]?.thumbnail ?? channel.avatar,
      videoIds: recent.map((l) => l.id),
      url: channel.url,
    };
  }, [lessons, lang, channel.avatar, channel.url]);

  const allCollections = useMemo(
    () => [latestUploadsPlaylist, ...playlists],
    [latestUploadsPlaylist, playlists]
  );

  const activePlaylist = useMemo(
    () =>
      selectedPlaylistId === "all"
        ? null
        : allCollections.find((p) => p.id === selectedPlaylistId) ?? null,
    [allCollections, selectedPlaylistId]
  );

  const resumeLesson = useMemo(() => {
    if (lastWatchedId) {
      const found = lessons.find((l) => l.id === lastWatchedId);
      if (found) return found;
    }
    const nextUncompleted = lessons.find((l) => !completedSet.has(l.id));
    return nextUncompleted ?? lessons[0];
  }, [lastWatchedId, lessons, completedSet]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const playlistIdSet = activePlaylist ? new Set(activePlaylist.videoIds) : null;

    return lessons.filter((lesson) => {
      if (playlistIdSet && !playlistIdSet.has(lesson.id)) {
        return false;
      }
      if (selectedTrack !== "all" && lesson.trackId !== selectedTrack) {
        return false;
      }
      if (statusFilter === "completed" && !completedSet.has(lesson.id)) {
        return false;
      }
      if (statusFilter === "todo" && completedSet.has(lesson.id)) {
        return false;
      }
      if (statusFilter === "bookmarked" && !bookmarkedSet.has(lesson.id)) {
        return false;
      }
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.summaryKm.toLowerCase().includes(q) ||
        lesson.summaryEn.toLowerCase().includes(q) ||
        lesson.keyTopics.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [
    lessons,
    activePlaylist,
    selectedTrack,
    statusFilter,
    searchQuery,
    completedSet,
    bookmarkedSet,
  ]);

  const overallPercent =
    lessons.length > 0
      ? Math.round((completedIds.length / lessons.length) * 100)
      : 0;

  const activeMobileTab: MobileNavTab =
    statusFilter === "bookmarked"
      ? "saved"
      : selectedPlaylistId !== "all"
      ? "series"
      : "home";

  const handleMobileTabSelect = (tab: "home" | "series" | "saved") => {
    if (tab === "home") {
      setSelectedPlaylistId("all");
      setSelectedTrack("all");
      setStatusFilter("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tab === "series") {
      collectionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (tab === "saved") {
      setSelectedPlaylistId("all");
      setSelectedTrack("all");
      setStatusFilter("bookmarked");
      lessonsListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        channelName={channel.name}
        channelHandle={channel.handle}
        channelUrl={channel.url}
        channelAvatar={channel.avatar}
        completedCount={completedIds.length}
        totalCount={lessons.length}
        lang={lang}
        theme={theme}
        onSetLang={setLang}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-4 pb-24 sm:px-6 sm:py-8 md:pb-8 lg:px-8">
        {/* Hero Section */}
        <section
          className={`relative overflow-hidden rounded-2xl border p-4 sm:rounded-3xl sm:p-8 lg:p-10 ${
            isLight
              ? "border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 shadow-sm"
              : "border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60"
          }`}
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="min-w-0 lg:col-span-7 space-y-3.5 sm:space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-400 sm:px-3 sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  {lang === "km"
                    ? "វេទិកាសិក្សាពី YouTube"
                    : "Official YouTube Hub"}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium sm:px-3 sm:text-xs ${
                    channel.syncSource === "live"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-slate-500/15 text-slate-400"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      channel.syncSource === "live"
                        ? "bg-emerald-400 animate-pulse"
                        : "bg-slate-400"
                    }`}
                  />
                  {channel.syncSource === "live"
                    ? lang === "km"
                      ? "Sync ស្វ័យប្រវត្តិ"
                      : "Auto-synced"
                    : lang === "km"
                    ? "ទិន្នន័យមេរៀន"
                    : "Cached"}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                {lang === "km" ? (
                  <>
                    កម្រងវីដេអូសិក្សា{" "}
                    <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      ពី YouTube របស់ខ្ញុំ
                    </span>
                  </>
                ) : (
                  <>
                    Video Series & Playlists{" "}
                    <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      from SAMET YouTube
                    </span>
                  </>
                )}
              </h1>

              <p
                className={`max-w-2xl text-xs leading-relaxed sm:text-base ${
                  isLight ? "text-slate-600" : "text-slate-300"
                }`}
              >
                {lang === "km"
                  ? "រាល់ពេលអ្នក Upload និង Public វីដេអូ ឬបង្កើត Playlist ថ្មីលើ @Samet99448 គេហទំព័រនឹងទាញមកបង្ហាញជាកម្រងវីដេអូដោយស្វ័យប្រវត្តិ។"
                  : "Every public video and playlist published on @Samet99448 is automatically synced into watchable collections with progress tracking, notes, and quizzes."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                {resumeLesson && (
                  <Link
                    href={`/lesson/${resumeLesson.id}`}
                    className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 transition active:scale-95 hover:bg-indigo-500 sm:flex-none sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <Play className="h-4 w-4 fill-current shrink-0" />
                    <span className="truncate">
                      {lastWatchedId
                        ? lang === "km"
                          ? "បន្តមេរៀន"
                          : "Continue"
                        : lang === "km"
                        ? "ចាប់ផ្តើមរៀន"
                        : "Start"}
                    </span>
                    <ArrowRight className="hidden h-4 w-4 sm:inline" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleSyncYouTube}
                  disabled={syncing}
                  className={`inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition active:scale-95 sm:flex-none sm:px-4 sm:py-3 sm:text-sm ${
                    isLight
                      ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      : "border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-800"
                  } disabled:opacity-60`}
                >
                  <RefreshCw
                    className={`h-4 w-4 shrink-0 ${syncing ? "animate-spin" : ""}`}
                  />
                  <span className="truncate">
                    {syncing
                      ? lang === "km"
                        ? "កំពុង Sync..."
                        : "Syncing..."
                      : lang === "km"
                      ? "ទាញវីដេអូថ្មី"
                      : "Sync YouTube"}
                  </span>
                </button>

                {newSyncNotice && (
                  <span className="w-full inline-flex items-center justify-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400 sm:w-auto">
                    {lang === "km"
                      ? `រកឃើញវីដេអូថ្មី ${newSyncNotice} ពី YouTube!`
                      : `${newSyncNotice} new videos synced!`}
                  </span>
                )}
              </div>
            </div>

            {/* Progress Summary Card */}
            <div className="min-w-0 lg:col-span-5">
              <div
                className={`rounded-2xl border p-4 backdrop-blur-sm sm:p-5 ${
                  isLight
                    ? "border-slate-200 bg-white/90 shadow-sm"
                    : "border-slate-800 bg-slate-950/75"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 sm:h-10 sm:w-10">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-400 sm:text-xs">
                        {lang === "km" ? "វឌ្ឍនភាពសរុប" : "Overall Progress"}
                      </p>
                      <p className="text-base font-bold sm:text-lg">
                        {overallPercent}%{" "}
                        <span className="text-xs font-normal text-slate-400">
                          ({completedIds.length}/{lessons.length})
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-slate-400 sm:text-xs">
                    <div>
                      {playlists.length}{" "}
                      {lang === "km" ? "កម្រង Playlist" : "playlists"}
                    </div>
                    <div>
                      {Object.values(notes).filter((n) => n.trim()).length}{" "}
                      {lang === "km" ? "កំណត់ត្រា" : "notes"}
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-3 h-2 w-full overflow-hidden rounded-full sm:mt-4 sm:h-2.5 ${
                    isLight ? "bg-slate-200" : "bg-slate-800"
                  }`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>

                {resumeLesson && (
                  <Link
                    href={`/lesson/${resumeLesson.id}`}
                    className={`mt-3.5 flex items-center gap-3 rounded-xl border p-2.5 transition active:scale-[0.99] sm:mt-4 sm:p-3 ${
                      isLight
                        ? "border-slate-200 bg-slate-50 hover:border-indigo-300"
                        : "border-slate-800 bg-slate-900/70 hover:border-indigo-500/50"
                    }`}
                  >
                    <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg sm:h-14 sm:w-24">
                      <Image
                        src={resumeLesson.thumbnail}
                        alt={resumeLesson.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400 sm:text-[11px]">
                        {lang === "km" ? "មេរៀនបន្ទាប់" : "Up Next"}
                      </p>
                      <p className="truncate text-xs font-semibold sm:text-sm">
                        {resumeLesson.title}
                      </p>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Published YouTube Playlists / Video Collections (Horizontal Swipe on Mobile) */}
        <section id="collections" ref={collectionsRef} className="mt-8 sm:mt-10 scroll-mt-16">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
            <div className="flex items-center gap-2">
              <ListVideo className="h-5 w-5 text-red-400" />
              <h2 className="text-lg font-bold sm:text-xl">
                {lang === "km"
                  ? "កម្រងវីដេអូ Public ពី YouTube"
                  : "Published YouTube Collections"}
              </h2>
            </div>
            {selectedPlaylistId !== "all" ? (
              <button
                type="button"
                onClick={() => setSelectedPlaylistId("all")}
                className="text-xs font-semibold text-indigo-400 hover:underline"
              >
                {lang === "km" ? "បង្ហាញវីដេអូទាំងអស់" : "Clear filter"}
              </button>
            ) : (
              <span className="text-[11px] font-medium text-slate-400 sm:hidden">
                {lang === "km" ? "អូសឆ្វេង/ស្តាំ →" : "Swipe →"}
              </span>
            )}
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {allCollections.map((pl) => {
              const firstVideoId = pl.videoIds[0];
              const doneInPlaylist = pl.videoIds.filter((id) =>
                completedSet.has(id)
              ).length;
              const isSelected = selectedPlaylistId === pl.id;
              const previewLessons = pl.videoIds
                .slice(0, 3)
                .map((id) => lessonMap.get(id))
                .filter((x): x is Lesson => Boolean(x));

              return (
                <div
                  key={pl.id}
                  className={`flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border transition sm:w-auto sm:max-w-none ${
                    isSelected
                      ? "border-indigo-500 ring-2 ring-indigo-500/25"
                      : isLight
                      ? "border-slate-200 bg-white shadow-sm hover:border-indigo-300"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/8] w-full overflow-hidden bg-slate-950">
                      <Image
                        src={pl.thumbnail}
                        alt={pl.title}
                        fill
                        sizes="(max-width: 768px) 85vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

                      <div className="absolute left-3 top-3 flex items-center gap-2">
                        <span className="rounded-md bg-red-600/90 px-2.5 py-0.5 text-[11px] font-bold text-white shadow">
                          {pl.id === "latest"
                            ? lang === "km"
                              ? "Upload ថ្មីៗ"
                              : "Latest Uploads"
                            : "YouTube Playlist"}
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                        <div>
                          <h3 className="text-base font-extrabold text-white line-clamp-1">
                            {pl.title}
                          </h3>
                          <p className="text-xs text-slate-300">
                            {pl.videoIds.length}{" "}
                            {lang === "km" ? "វីដេអូ" : "videos"} •{" "}
                            {doneInPlaylist}/{pl.videoIds.length}{" "}
                            {lang === "km" ? "បានរៀន" : "done"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Preview list inside collection */}
                    <div className="space-y-1 p-3">
                      {previewLessons.map((v, i) => (
                        <Link
                          key={v.id}
                          href={`/lesson/${v.id}?playlist=${encodeURIComponent(pl.id)}`}
                          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition active:scale-[0.99] ${
                            isLight
                              ? "hover:bg-slate-100 text-slate-700"
                              : "hover:bg-slate-800/80 text-slate-300"
                          }`}
                        >
                          <span className="truncate font-medium">
                            {i + 1}. {v.title}
                          </span>
                          {v.duration && (
                            <span className="shrink-0 font-mono text-[11px] text-slate-400">
                              {v.duration}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-2 border-t px-3.5 py-2.5 ${
                      isLight ? "border-slate-100" : "border-slate-800"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlaylistId(isSelected ? "all" : pl.id);
                        setSelectedTrack("all");
                        lessonsListRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : isLight
                          ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                      }`}
                    >
                      {isSelected
                        ? lang === "km"
                          ? "កំពុងតម្រង ✓"
                          : "Filtered ✓"
                        : lang === "km"
                        ? "បង្ហាញក្នុងបញ្ជី"
                        : "Filter List"}
                    </button>

                    {firstVideoId && (
                      <Link
                        href={`/lesson/${firstVideoId}?playlist=${encodeURIComponent(pl.id)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white transition active:scale-95 hover:bg-indigo-500"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {lang === "km" ? "ចូលមើលកម្រង" : "Watch Series"}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Course Tracks Section (Horizontal Swipe on Mobile) */}
        <section className="mt-8 sm:mt-10">
          <div className="mb-3.5 flex items-center justify-between sm:mb-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-bold sm:text-xl">
                {lang === "km"
                  ? "វគ្គសិក្សាតាមប្រធានបទ"
                  : "Topic Learning Tracks"}
              </h2>
            </div>
            {selectedTrack !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedTrack("all")}
                className="text-xs font-semibold text-indigo-400 hover:underline"
              >
                {lang === "km" ? "បង្ហាញវគ្គទាំងអស់" : "Show all tracks"}
              </button>
            )}
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {tracks.map((track) => {
              const trackLessons = lessons.filter(
                (l) => l.trackId === track.id
              );
              const doneInTrack = trackLessons.filter((l) =>
                completedSet.has(l.id)
              ).length;
              const trackPct =
                trackLessons.length > 0
                  ? Math.round((doneInTrack / trackLessons.length) * 100)
                  : 0;
              const isSelected = selectedTrack === track.id;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSelectedTrack(isSelected ? "all" : track.id);
                    setSelectedPlaylistId("all");
                  }}
                  className={`group flex w-[72vw] max-w-[260px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-4 text-left transition active:scale-[0.98] sm:w-auto sm:max-w-none sm:p-5 ${
                    isSelected
                      ? "border-indigo-500 ring-2 ring-indigo-500/25"
                      : isLight
                      ? "border-slate-200 bg-white hover:border-indigo-300 shadow-sm"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded-lg bg-gradient-to-r ${track.accent} px-2.5 py-1 text-[11px] font-bold text-white`}
                      >
                        {track.badgeText}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {trackLessons.length}{" "}
                        {lang === "km" ? "វីដេអូ" : "videos"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold leading-snug group-hover:text-indigo-400 transition sm:text-base">
                      {lang === "km" ? track.titleKm : track.titleEn}
                    </h3>
                    <p
                      className={`mt-1.5 line-clamp-2 text-xs ${
                        isLight ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      {lang === "km"
                        ? track.descriptionKm
                        : track.descriptionEn}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                      <span>
                        {doneInTrack}/{trackLessons.length}{" "}
                        {lang === "km" ? "ចប់" : "done"}
                      </span>
                      <span>{trackPct}%</span>
                    </div>
                    <div
                      className={`h-1.5 w-full overflow-hidden rounded-full ${
                        isLight ? "bg-slate-200" : "bg-slate-800"
                      }`}
                    >
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${track.accent} transition-all duration-300`}
                        style={{ width: `${trackPct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Filter Banner + Search & Filter Bar */}
        <section ref={lessonsListRef} className="mt-8 space-y-3.5 sm:mt-10 sm:space-y-4 scroll-mt-16">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FolderKanban className="h-5 w-5 shrink-0 text-indigo-400" />
              <h2 className="truncate text-lg font-bold sm:text-xl">
                {activePlaylist
                  ? `${lang === "km" ? "កម្រង" : "Collection"}: ${activePlaylist.title}`
                  : selectedTrack !== "all"
                  ? lang === "km"
                    ? trackMap.get(selectedTrack)?.titleKm
                    : trackMap.get(selectedTrack)?.titleEn
                  : lang === "km"
                  ? `វីដេអូមេរៀនទាំងអស់ (${filteredLessons.length})`
                  : `All Video Lessons (${filteredLessons.length})`}
              </h2>
            </div>
            {(activePlaylist || selectedTrack !== "all" || searchQuery || statusFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedPlaylistId("all");
                  setSelectedTrack("all");
                  setStatusFilter("all");
                  setSearchQuery("");
                }}
                className="shrink-0 text-xs font-semibold text-indigo-400 hover:underline"
              >
                {lang === "km" ? "បង្ហាញទាំងអស់" : "Reset"}
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "km"
                    ? "ស្វែងរកមេរៀន (ឧ. Python, Docker, Excel)..."
                    : "Search lessons (e.g. Python, Docker)..."
                }
                className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${
                  isLight
                    ? "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                    : "border-slate-800 bg-slate-900 text-slate-100 placeholder:text-slate-500"
                }`}
              />
            </div>

            <div className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {(
                [
                  { id: "all", km: "ទាំងអស់", en: "All" },
                  { id: "todo", km: "មិនទាន់រៀន", en: "To Learn" },
                  { id: "completed", km: "រៀនចប់", en: "Completed" },
                  { id: "bookmarked", km: "រក្សាទុក", en: "Saved" },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                      active
                        ? "bg-indigo-600 text-white"
                        : isLight
                        ? "bg-slate-200/70 text-slate-700 hover:bg-slate-200"
                        : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                    }`}
                  >
                    {lang === "km" ? tab.km : tab.en}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Lessons Grid */}
        <section className="mt-5 sm:mt-6">
          {filteredLessons.length === 0 ? (
            <div
              className={`rounded-2xl border p-10 text-center sm:p-12 ${
                isLight
                  ? "border-slate-200 bg-white"
                  : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <p className="text-base font-semibold">
                {lang === "km"
                  ? "រកមិនឃើញមេរៀនដែលត្រូវនឹងការស្វែងរកទេ"
                  : "No lessons match your current filter"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlaylistId("all");
                  setSelectedTrack("all");
                  setStatusFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 text-sm font-semibold text-indigo-400 hover:underline"
              >
                {lang === "km" ? "សម្អាតតម្រង" : "Reset filters"}
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filteredLessons.map((lesson) => {
                const track = trackMap.get(lesson.trackId);
                const isDone = completedSet.has(lesson.id);
                const isSaved = bookmarkedSet.has(lesson.id);
                const hasNote = Boolean(notes[lesson.id]?.trim());
                const lessonHref = activePlaylist
                  ? `/lesson/${lesson.id}?playlist=${encodeURIComponent(activePlaylist.id)}`
                  : `/lesson/${lesson.id}`;

                return (
                  <article
                    key={lesson.id}
                    className={`group flex flex-col overflow-hidden rounded-2xl border transition active:scale-[0.99] sm:active:scale-100 ${
                      isLight
                        ? "border-slate-200 bg-white shadow-sm hover:border-indigo-300 hover:shadow-md"
                        : "border-slate-800 bg-slate-900/60 hover:border-indigo-500/50"
                    }`}
                  >
                    <Link
                      href={lessonHref}
                      className="relative aspect-video w-full overflow-hidden bg-slate-950"
                    >
                      <Image
                        src={lesson.thumbnail}
                        alt={lesson.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        {track && (
                          <span
                            className={`rounded-md bg-gradient-to-r ${track.accent} px-2 py-0.5 text-[11px] font-bold text-white shadow`}
                          >
                            {track.badgeText}
                          </span>
                        )}
                        {lesson.isFromPlaylist && (
                          <span className="rounded-md bg-slate-900/85 px-2 py-0.5 text-[11px] font-semibold text-slate-200 shadow">
                            {lesson.isFromPlaylist}
                          </span>
                        )}
                        {lesson.isLiveSynced && (
                          <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white shadow">
                            NEW
                          </span>
                        )}
                      </div>

                      {/* Play overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600/95 text-white shadow-xl">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      {/* Bottom status */}
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            <CheckCircle2 className="h-3 w-3" />
                            {lang === "km" ? "រៀនចប់" : "Done"}
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                            {lesson.level}
                          </span>
                        )}

                        {lesson.duration && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                            <Clock className="h-3 w-3" />
                            {lesson.duration}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <Link
                          href={lessonHref}
                          className="line-clamp-2 text-base font-bold leading-snug transition group-hover:text-indigo-400"
                        >
                          {lesson.title}
                        </Link>
                        <p
                          className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                            isLight ? "text-slate-600" : "text-slate-400"
                          }`}
                        >
                          {lang === "km" ? lesson.summaryKm : lesson.summaryEn}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {lesson.keyTopics.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                isLight
                                  ? "bg-slate-100 text-slate-600"
                                  : "bg-slate-800 text-slate-300"
                              }`}
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`mt-4 flex items-center justify-between border-t pt-3 ${
                          isLight ? "border-slate-100" : "border-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleComplete(lesson.id)}
                            title={
                              lang === "km"
                                ? "សម្គាល់ថារៀនចប់"
                                : "Mark as completed"
                            }
                            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
                              isDone
                                ? "bg-emerald-500/15 text-emerald-400"
                                : isLight
                                ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isDone
                              ? lang === "km"
                                ? "ចប់ហើយ"
                                : "Completed"
                              : lang === "km"
                              ? "រៀនចប់"
                              : "Complete"}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleBookmark(lesson.id)}
                            aria-label="Bookmark lesson"
                            className={`flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg p-1.5 transition active:scale-95 ${
                              isSaved
                                ? "bg-amber-500/15 text-amber-400"
                                : isLight
                                ? "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                            }`}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${
                                isSaved ? "fill-current" : ""
                              }`}
                            />
                          </button>

                          {hasNote && (
                            <span
                              title={
                                lang === "km" ? "មានកំណត់ត្រា" : "Has notes"
                              }
                              className="text-indigo-400"
                            >
                              <FileText className="h-4 w-4" />
                            </span>
                          )}
                        </div>

                        <Link
                          href={lessonHref}
                          className="inline-flex items-center gap-1 py-1 text-xs font-bold text-indigo-400 hover:text-indigo-300"
                        >
                          {lang === "km" ? "ចូលរៀន" : "Watch"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer
        className={`mt-8 hidden border-t py-6 text-center text-xs md:block ${
          isLight
            ? "border-slate-200 text-slate-500"
            : "border-slate-800/80 text-slate-500"
        }`}
      >
        <p>
          SAMET Academy •{" "}
          {lang === "km"
            ? "រៀបចំមេរៀនពីឆានែល YouTube"
            : "Powered by YouTube channel"}{" "}
          <a
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-400 hover:underline"
          >
            {channel.handle}
          </a>
        </p>
      </footer>

      <MobileBottomNav
        activeTab={activeMobileTab}
        resumeLessonId={resumeLesson?.id}
        savedCount={bookmarkedIds.length}
        lang={lang}
        theme={theme}
        onSelectDashboardTab={handleMobileTabSelect}
      />
    </div>
  );
}
