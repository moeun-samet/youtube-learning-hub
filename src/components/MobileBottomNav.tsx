"use client";

import Link from "next/link";
import { Bookmark, Home, ListVideo, PlayCircle } from "lucide-react";
import { Language, ThemeMode } from "@/hooks/useLearningState";

export type MobileNavTab = "home" | "series" | "saved" | "watch";

interface MobileBottomNavProps {
  activeTab: MobileNavTab;
  resumeLessonId?: string;
  savedCount: number;
  lang: Language;
  theme: ThemeMode;
  onSelectDashboardTab?: (tab: "home" | "series" | "saved") => void;
}

export function MobileBottomNav({
  activeTab,
  resumeLessonId,
  savedCount,
  lang,
  theme,
  onSelectDashboardTab,
}: MobileBottomNavProps) {
  const isLight = theme === "light";

  const baseClass = `fixed inset-x-0 bottom-0 z-50 border-t backdrop-blur-xl pb-safe md:hidden transition-colors ${
    isLight
      ? "border-slate-200/90 bg-white/92 text-slate-700"
      : "border-slate-800/90 bg-slate-950/92 text-slate-300"
  }`;

  const itemClass = (isActive: boolean) =>
    `relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition active:scale-95 ${
      isActive
        ? "text-indigo-400"
        : isLight
        ? "text-slate-500 hover:text-slate-900"
        : "text-slate-400 hover:text-slate-200"
    }`;

  return (
    <nav aria-label="Mobile Navigation" className={baseClass}>
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2">
        {onSelectDashboardTab ? (
          <button
            type="button"
            onClick={() => onSelectDashboardTab("home")}
            className={itemClass(activeTab === "home")}
          >
            <Home className="h-5 w-5" />
            <span>{lang === "km" ? "ទំព័រដើម" : "Home"}</span>
          </button>
        ) : (
          <Link href="/" className={itemClass(activeTab === "home")}>
            <Home className="h-5 w-5" />
            <span>{lang === "km" ? "ទំព័រដើម" : "Home"}</span>
          </Link>
        )}

        {onSelectDashboardTab ? (
          <button
            type="button"
            onClick={() => onSelectDashboardTab("series")}
            className={itemClass(activeTab === "series")}
          >
            <ListVideo className="h-5 w-5" />
            <span>{lang === "km" ? "កម្រងវីដេអូ" : "Series"}</span>
          </button>
        ) : (
          <Link href="/#collections" className={itemClass(activeTab === "series")}>
            <ListVideo className="h-5 w-5" />
            <span>{lang === "km" ? "កម្រងវីដេអូ" : "Series"}</span>
          </Link>
        )}

        {onSelectDashboardTab ? (
          <button
            type="button"
            onClick={() => onSelectDashboardTab("saved")}
            className={itemClass(activeTab === "saved")}
          >
            <div className="relative">
              <Bookmark className="h-5 w-5" />
              {savedCount > 0 && (
                <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-bold text-slate-950">
                  {savedCount}
                </span>
              )}
            </div>
            <span>{lang === "km" ? "រក្សាទុក" : "Saved"}</span>
          </button>
        ) : (
          <Link href="/?status=bookmarked" className={itemClass(activeTab === "saved")}>
            <div className="relative">
              <Bookmark className="h-5 w-5" />
              {savedCount > 0 && (
                <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-bold text-slate-950">
                  {savedCount}
                </span>
              )}
            </div>
            <span>{lang === "km" ? "រក្សាទុក" : "Saved"}</span>
          </Link>
        )}

        {resumeLessonId ? (
          <Link
            href={`/lesson/${resumeLessonId}`}
            className={itemClass(activeTab === "watch")}
          >
            <PlayCircle className="h-5 w-5" />
            <span>{lang === "km" ? "រៀនបន្ត" : "Watch"}</span>
          </Link>
        ) : (
          <span className={`${itemClass(false)} opacity-40`}>
            <PlayCircle className="h-5 w-5" />
            <span>{lang === "km" ? "រៀនបន្ត" : "Watch"}</span>
          </span>
        )}
      </div>
    </nav>
  );
}
