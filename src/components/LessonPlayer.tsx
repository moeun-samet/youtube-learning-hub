"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  Info,
  ListVideo,
  Sparkles,
} from "lucide-react";
import { ChannelInfo, Lesson, Track, YouTubePlaylist } from "@/types/learning";
import { useLearningState } from "@/hooks/useLearningState";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";

interface LessonPlayerProps {
  lesson: Lesson;
  allLessons: Lesson[];
  playlists: YouTubePlaylist[];
  activePlaylistId: string | null;
  tracks: Track[];
  channel: ChannelInfo;
}

type PlayerTab = "overview" | "notes" | "quiz" | "curriculum";
type SidebarScope = "playlist" | "track" | "all";

export function LessonPlayer({
  lesson,
  allLessons,
  playlists,
  activePlaylistId,
  tracks,
  channel,
}: LessonPlayerProps) {
  const {
    completedIds,
    bookmarkedIds,
    notes,
    quizPassedIds,
    lang,
    theme,
    toggleComplete,
    toggleBookmark,
    saveNote,
    markQuizPassed,
    setLastWatched,
    setLang,
    toggleTheme,
  } = useLearningState();

  const [activeTab, setActiveTab] = useState<PlayerTab>("overview");
  const [sidebarScope, setSidebarScope] = useState<SidebarScope>(
    activePlaylistId ? "playlist" : "track"
  );
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const isLight = theme === "light";

  useEffect(() => {
    setLastWatched(lesson.id);
  }, [lesson.id, setLastWatched]);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const currentTrack = useMemo(
    () => tracks.find((t) => t.id === lesson.trackId),
    [tracks, lesson.trackId]
  );

  const activePlaylist = useMemo(() => {
    if (activePlaylistId === "latest") {
      return {
        id: "latest",
        title: lang === "km" ? "វីដេអូថ្មីៗទើប Upload" : "Latest Public Uploads",
        videoIds: allLessons.slice(0, 10).map((l) => l.id),
      };
    }
    if (activePlaylistId) {
      const found = playlists.find((p) => p.id === activePlaylistId);
      if (found) return found;
    }
    return (
      playlists.find(
        (p) =>
          p.videoIds.includes(lesson.id) || lesson.playlistIds?.includes(p.id)
      ) ?? null
    );
  }, [activePlaylistId, playlists, allLessons, lesson, lang]);

  const lessonMap = useMemo(
    () => new Map(allLessons.map((l) => [l.id, l])),
    [allLessons]
  );

  const trackLessons = useMemo(
    () => allLessons.filter((l) => l.trackId === lesson.trackId),
    [allLessons, lesson.trackId]
  );

  const collectionLessons = useMemo(() => {
    if (activePlaylist) {
      const matched = activePlaylist.videoIds
        .map((id) => lessonMap.get(id))
        .filter((x): x is Lesson => Boolean(x));
      if (matched.length > 0) return matched;
    }
    return trackLessons;
  }, [activePlaylist, lessonMap, trackLessons]);

  const sidebarLessons = useMemo(() => {
    if (sidebarScope === "all") return allLessons;
    if (sidebarScope === "playlist" && activePlaylist) return collectionLessons;
    return trackLessons;
  }, [sidebarScope, activePlaylist, collectionLessons, trackLessons, allLessons]);

  const currentIndex = sidebarLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? sidebarLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < sidebarLessons.length - 1
      ? sidebarLessons[currentIndex + 1]
      : null;

  const buildLessonHref = (targetId: string) => {
    if (sidebarScope === "playlist" && activePlaylist) {
      return `/lesson/${targetId}?playlist=${encodeURIComponent(activePlaylist.id)}`;
    }
    return `/lesson/${targetId}`;
  };

  const isDone = completedSet.has(lesson.id);
  const isSaved = bookmarkedSet.has(lesson.id);
  const noteValue = notes[lesson.id] ?? "";
  const isQuizPassed = quizPassedIds.includes(lesson.id);

  const handleDownloadNotes = (format: "txt" | "md") => {
    const body = noteValue || "(Empty)";
    const content =
      format === "txt"
        ? `${lesson.title}\nYouTube: https://www.youtube.com/watch?v=${lesson.id}\nDate: ${formattedDate}\n\n--- Study Notes ---\n${body}\n`
        : `# ${lesson.title}\nYouTube: https://www.youtube.com/watch?v=${lesson.id}\n\n## Study Notes\n${body}\n`;
    const mime =
      format === "txt"
        ? "text/plain;charset=utf-8"
        : "text/markdown;charset=utf-8";
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `notes-${lesson.id}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    if (!lesson.quiz) return;
    const allCorrect = lesson.quiz.every(
      (q, idx) => selectedAnswers[idx] === q.correctIndex
    );
    if (allCorrect) {
      markQuizPassed(lesson.id);
    }
  };

  const rawDate = lesson.publishedAt.slice(0, 10);
  const formattedDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
    ? rawDate
    : lesson.publishedAt;

  const renderCurriculumItems = () => (
    <>
      <div
        className={`mb-3 grid gap-1 rounded-xl p-1 text-[11px] font-semibold ${
          activePlaylist ? "grid-cols-3" : "grid-cols-2"
        } ${isLight ? "bg-slate-100" : "bg-slate-950/70"}`}
      >
        {activePlaylist && (
          <button
            type="button"
            onClick={() => setSidebarScope("playlist")}
            className={`rounded-lg px-2 py-1.5 transition ${
              sidebarScope === "playlist"
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {lang === "km" ? "កម្រងនេះ" : "Playlist"}
          </button>
        )}
        <button
          type="button"
          onClick={() => setSidebarScope("track")}
          className={`rounded-lg px-2 py-1.5 transition ${
            sidebarScope === "track"
              ? "bg-indigo-600 text-white"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {lang === "km" ? "តាមវគ្គ" : "Track"}
        </button>
        <button
          type="button"
          onClick={() => setSidebarScope("all")}
          className={`rounded-lg px-2 py-1.5 transition ${
            sidebarScope === "all"
              ? "bg-indigo-600 text-white"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {lang === "km"
            ? `ទាំងអស់ (${allLessons.length})`
            : `All (${allLessons.length})`}
        </button>
      </div>

      <div className="max-h-[55vh] lg:max-h-[65vh] space-y-2 overflow-y-auto pr-1">
        {sidebarLessons.map((item, idx) => {
          const active = item.id === lesson.id;
          const done = completedSet.has(item.id);

          return (
            <Link
              key={item.id}
              href={buildLessonHref(item.id)}
              className={`flex items-center gap-3 rounded-xl border p-2.5 transition active:scale-[0.99] ${
                active
                  ? "border-indigo-500 bg-indigo-500/15"
                  : isLight
                  ? "border-slate-100 bg-slate-50/70 hover:border-slate-300"
                  : "border-slate-800/80 bg-slate-950/50 hover:border-slate-700"
              }`}
            >
              <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-950">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                {item.duration && (
                  <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.2 font-mono text-[10px] text-white">
                    {item.duration}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400">
                    #{idx + 1}
                  </span>
                  {done && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                </div>
                <p
                  className={`line-clamp-2 text-xs font-semibold leading-snug ${
                    active ? "text-indigo-400" : ""
                  }`}
                >
                  {item.title}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        channelName={channel.name}
        channelHandle={channel.handle}
        channelUrl={channel.url}
        channelAvatar={channel.avatar}
        completedCount={completedIds.length}
        totalCount={allLessons.length}
        lang={lang}
        theme={theme}
        onSetLang={setLang}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-3 pb-24 sm:px-6 sm:py-6 md:pb-8 lg:px-8">
        {/* Top Breadcrumb + Prev/Next */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <Link
              href="/"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold transition active:scale-95 ${
                isLight
                  ? "bg-slate-200/70 text-slate-700 hover:bg-slate-200"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">
                {lang === "km" ? "ត្រឡប់ទៅកម្រងវីដេអូ" : "All Collections"}
              </span>
              <span className="sm:hidden">
                {lang === "km" ? "ត្រឡប់" : "Back"}
              </span>
            </Link>
            {activePlaylist && sidebarScope === "playlist" ? (
              <>
                <span className="text-slate-500">/</span>
                <span className="truncate font-medium text-red-400">
                  {activePlaylist.title}
                </span>
              </>
            ) : currentTrack ? (
              <>
                <span className="text-slate-500">/</span>
                <span className="truncate font-medium text-indigo-400">
                  {lang === "km"
                    ? currentTrack.titleKm
                    : currentTrack.titleEn}
                </span>
              </>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {prevLesson && (
              <Link
                href={buildLessonHref(prevLesson.id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition active:scale-95 sm:px-3 ${
                  isLight
                    ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {lang === "km" ? "មុន" : "Prev"}
              </Link>
            )}
            {nextLesson && (
              <Link
                href={buildLessonHref(nextLesson.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition active:scale-95 hover:bg-indigo-500"
              >
                {lang === "km" ? "មេរៀនបន្ទាប់" : "Next"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Classroom Layout */}
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Sticky Edge-to-Edge Video on Phone + Tabs */}
          <div className="min-w-0 lg:col-span-8 space-y-4 sm:space-y-5">
            {/* Embedded YouTube Player (Sticky under navbar on phone like YouTube Mobile App) */}
            <div className="sticky top-[57px] z-30 -mx-4 overflow-hidden bg-black shadow-2xl sm:top-[65px] sm:mx-0 sm:rounded-2xl sm:border sm:border-slate-800 lg:static">
              <div className="relative aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${lesson.id}?rel=0&modestbranding=1`}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>

            {/* Title & Action Bar */}
            <div
              className={`rounded-2xl border p-4 sm:p-5 ${
                isLight
                  ? "border-slate-200 bg-white shadow-sm"
                  : "border-slate-800 bg-slate-900/60"
              }`}
            >
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {currentTrack && (
                      <span
                        className={`rounded-md bg-gradient-to-r ${currentTrack.accent} px-2.5 py-0.5 text-[11px] font-bold text-white`}
                      >
                        {currentTrack.badgeText}
                      </span>
                    )}
                    {lesson.isFromPlaylist && (
                      <span className="rounded-md bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-400">
                        Playlist: {lesson.isFromPlaylist}
                      </span>
                    )}
                    <span className="rounded-md bg-slate-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-slate-400">
                      {lesson.level}
                    </span>
                    {lesson.duration && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {lesson.duration}
                      </span>
                    )}
                    <span className="text-xs text-slate-400">
                      • {formattedDate}
                    </span>
                  </div>

                  <h1 className="text-lg font-extrabold leading-snug sm:text-2xl">
                    {lesson.title}
                  </h1>
                </div>

                {/* Touch-friendly wrapping action pills on mobile */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleComplete(lesson.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 sm:px-4 ${
                      isDone
                        ? "bg-emerald-600 text-white shadow-sm hover:bg-emerald-500"
                        : isLight
                        ? "bg-slate-100 text-slate-800 hover:bg-slate-200"
                        : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isDone
                      ? lang === "km"
                        ? "បានរៀនចប់ ✓"
                        : "Completed ✓"
                      : lang === "km"
                      ? "សម្គាល់ថារៀនចប់"
                      : "Mark Complete"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(lesson.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition active:scale-95 ${
                      isSaved
                        ? "border-amber-500/50 bg-amber-500/15 text-amber-400"
                        : isLight
                        ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                    />
                    {lang === "km" ? "រក្សាទុក" : "Save"}
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${lesson.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition active:scale-95 ${
                      isLight
                        ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Workspace Tabs (includes Curriculum tab on mobile!) */}
              <div
                className={`mt-5 flex gap-1.5 overflow-x-auto border-b pb-3 no-scrollbar sm:mt-6 sm:gap-2 ${
                  isLight ? "border-slate-200" : "border-slate-800"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === "overview"
                      ? "bg-indigo-600 text-white"
                      : isLight
                      ? "text-slate-600 hover:bg-slate-100"
                      : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  <Info className="h-4 w-4" />
                  {lang === "km" ? "សេចក្តីសង្ខេប" : "Overview"}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("curriculum")}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition lg:hidden ${
                    activeTab === "curriculum"
                      ? "bg-indigo-600 text-white"
                      : isLight
                      ? "text-slate-600 hover:bg-slate-100"
                      : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  <ListVideo className="h-4 w-4" />
                  {lang === "km"
                    ? `កម្រង (${sidebarLessons.length})`
                    : `Playlist (${sidebarLessons.length})`}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("notes")}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === "notes"
                      ? "bg-indigo-600 text-white"
                      : isLight
                      ? "text-slate-600 hover:bg-slate-100"
                      : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  {lang === "km" ? "កំណត់ត្រា" : "Notes"}
                  {noteValue.trim() && (
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  )}
                </button>

                {lesson.quiz && lesson.quiz.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("quiz")}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                      activeTab === "quiz"
                        ? "bg-indigo-600 text-white"
                        : isLight
                        ? "text-slate-600 hover:bg-slate-100"
                        : "text-slate-400 hover:bg-slate-800"
                    }`}
                  >
                    <HelpCircle className="h-4 w-4" />
                    {lang === "km" ? "សំណួរ" : "Quiz"}
                    {isQuizPassed && (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400">
                        ✓
                      </span>
                    )}
                  </button>
                )}
              </div>

              {/* Tab Content */}
              <div className="pt-4 sm:pt-5">
                {activeTab === "overview" && (
                  <div className="space-y-4">
                    <p
                      className={`text-sm leading-relaxed ${
                        isLight ? "text-slate-700" : "text-slate-300"
                      }`}
                    >
                      {lang === "km" ? lesson.summaryKm : lesson.summaryEn}
                    </p>

                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        {lang === "km"
                          ? "ចំណុចសំខាន់ៗក្នុងមេរៀន"
                          : "Key Concepts Covered"}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {lesson.keyTopics.map((topic) => (
                          <span
                            key={topic}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                              isLight
                                ? "bg-indigo-50 text-indigo-700"
                                : "bg-indigo-500/15 text-indigo-300"
                            }`}
                          >
                            #{topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Up Next compact card on mobile */}
                    {nextLesson && (
                      <div className="pt-2 lg:hidden">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
                          {lang === "km" ? "វីដេអូបន្ទាប់ក្នុងកម្រង" : "Up Next"}
                        </p>
                        <Link
                          href={buildLessonHref(nextLesson.id)}
                          className={`flex items-center gap-3 rounded-xl border p-2.5 transition active:scale-[0.99] ${
                            isLight
                              ? "border-slate-200 bg-slate-50"
                              : "border-slate-800 bg-slate-950/60"
                          }`}
                        >
                          <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-950">
                            <Image
                              src={nextLesson.thumbnail}
                              alt={nextLesson.title}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-xs font-semibold">
                              {nextLesson.title}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-indigo-400" />
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "curriculum" && (
                  <div className="lg:hidden">{renderCurriculumItems()}</div>
                )}

                {activeTab === "notes" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-slate-400">
                        {lang === "km"
                          ? "រក្សាទុកស្វ័យប្រវត្តិក្នុង Browser"
                          : "Auto-saved locally in your browser."}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDownloadNotes("txt")}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition active:scale-95 hover:bg-indigo-500"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {lang === "km" ? "ទាញយក .txt" : "Save .txt"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadNotes("md")}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                            isLight
                              ? "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                              : "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                          }`}
                        >
                          <Download className="h-3.5 w-3.5" />
                          {lang === "km" ? "ទាញយក .md" : "Save .md"}
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={7}
                      value={noteValue}
                      onChange={(e) => saveNote(lesson.id, e.target.value)}
                      placeholder={
                        lang === "km"
                          ? "សរសេរកំណត់ត្រា ឬកូដសំខាន់ៗពីវីដេអូនេះនៅទីនេះ..."
                          : "Write your key takeaways, commands, or code snippets here..."
                      }
                      className={`w-full rounded-xl border p-3.5 font-mono text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${
                        isLight
                          ? "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                          : "border-slate-800 bg-slate-950 text-slate-100 placeholder:text-slate-500"
                      }`}
                    />
                  </div>
                )}

                {activeTab === "quiz" && lesson.quiz && (
                  <div className="space-y-4">
                    {lesson.quiz.map((q, qIdx) => {
                      const chosen = selectedAnswers[qIdx];
                      const isCorrect = chosen === q.correctIndex;
                      return (
                        <div
                          key={qIdx}
                          className={`rounded-xl border p-4 ${
                            isLight
                              ? "border-slate-200 bg-slate-50"
                              : "border-slate-800 bg-slate-950/60"
                          }`}
                        >
                          <p className="text-sm font-bold">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="mt-3 space-y-2">
                            {q.options.map((opt, oIdx) => {
                              const selected = chosen === oIdx;
                              let stateClass = isLight
                                ? "border-slate-200 bg-white hover:border-indigo-300"
                                : "border-slate-800 bg-slate-900 hover:border-slate-700";

                              if (quizSubmitted) {
                                if (oIdx === q.correctIndex) {
                                  stateClass =
                                    "border-emerald-500 bg-emerald-500/15 text-emerald-400";
                                } else if (selected) {
                                  stateClass =
                                    "border-rose-500 bg-rose-500/15 text-rose-400";
                                }
                              } else if (selected) {
                                stateClass =
                                  "border-indigo-500 bg-indigo-500/15 text-indigo-400";
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => {
                                    setQuizSubmitted(false);
                                    setSelectedAnswers((prev) => ({
                                      ...prev,
                                      [qIdx]: oIdx,
                                    }));
                                  }}
                                  className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition active:scale-[0.99] ${stateClass}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {quizSubmitted && (
                            <p
                              className={`mt-3 text-xs ${
                                isCorrect
                                  ? "text-emerald-400"
                                  : "text-amber-400"
                              }`}
                            >
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handleCheckQuiz}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition active:scale-95 hover:bg-indigo-500"
                      >
                        <Sparkles className="h-4 w-4" />
                        {lang === "km" ? "ពិនិត្យចម្លើយ" : "Check Answers"}
                      </button>

                      {isQuizPassed && (
                        <span className="text-xs font-bold text-emerald-400">
                          {lang === "km"
                            ? "អបអរសាទរ! អ្នកបានឆ្លើយត្រូវទាំងអស់ 🎉"
                            : "Great job! Quiz passed 🎉"}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Desktop Playlist / Track Curriculum Sidebar */}
          <aside className="hidden lg:block lg:col-span-4">
            <div
              className={`sticky top-20 rounded-2xl border p-4 ${
                isLight
                  ? "border-slate-200 bg-white shadow-sm"
                  : "border-slate-800 bg-slate-900/60"
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <ListVideo className="h-4 w-4 shrink-0 text-indigo-400" />
                  <h2 className="truncate text-sm font-bold">
                    {sidebarScope === "playlist" && activePlaylist
                      ? activePlaylist.title
                      : sidebarScope === "all"
                      ? lang === "km"
                        ? "វីដេអូទាំងអស់"
                        : "All Videos"
                      : lang === "km"
                      ? "មេរៀនក្នុងវគ្គនេះ"
                      : "Course Curriculum"}
                  </h2>
                </div>
                <span className="shrink-0 text-xs font-medium text-slate-400">
                  {sidebarLessons.length}
                </span>
              </div>

              {renderCurriculumItems()}
            </div>
          </aside>
        </div>
      </main>

      <MobileBottomNav
        activeTab="watch"
        resumeLessonId={lesson.id}
        savedCount={bookmarkedIds.length}
        lang={lang}
        theme={theme}
      />
    </div>
  );
}
