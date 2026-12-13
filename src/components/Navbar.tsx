"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  Moon,
  Sun,
  Trophy,
} from "lucide-react";
import { Language, ThemeMode } from "@/hooks/useLearningState";

interface NavbarProps {
  channelName: string;
  channelHandle: string;
  channelUrl: string;
  channelAvatar: string;
  completedCount: number;
  totalCount: number;
  lang: Language;
  theme: ThemeMode;
  onSetLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function Navbar({
  channelName,
  channelHandle,
  channelUrl,
  channelAvatar,
  completedCount,
  totalCount,
  lang,
  theme,
  onSetLang,
  onToggleTheme,
}: NavbarProps) {
  const isLight = theme === "light";
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
        isLight
          ? "border-slate-200/80 bg-white/90 text-slate-900"
          : "border-slate-800/80 bg-slate-950/90 text-slate-100"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-2 ring-indigo-500/40 transition group-hover:ring-indigo-400 sm:h-10 sm:w-10">
            <Image
              src={channelAvatar}
              alt={channelName}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="truncate text-sm font-bold tracking-tight sm:text-base">
                {channelName} Academy
              </span>
              <span className="hidden rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-semibold text-indigo-400 sm:inline-block">
                {channelHandle}
              </span>
            </div>
            <p
              className={`truncate text-[11px] sm:text-xs ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {lang === "km"
                ? "កម្មវិធីសិក្សាពី YouTube"
                : "YouTube Learning App"}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Compact mobile progress pill + full desktop pill */}
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:py-1.5 sm:text-xs ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-700"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span className="md:hidden">{pct}%</span>
            <span className="hidden md:inline">
              {completedCount}/{totalCount}{" "}
              {lang === "km" ? "មេរៀន" : "lessons"} ({pct}%)
            </span>
          </div>

          {/* Language Switcher */}
          <div
            className={`flex items-center rounded-full border p-0.5 text-[11px] font-semibold sm:text-xs ${
              isLight
                ? "border-slate-200 bg-slate-100"
                : "border-slate-800 bg-slate-900"
            }`}
          >
            <button
              type="button"
              onClick={() => onSetLang("km")}
              className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
                lang === "km"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : isLight
                  ? "text-slate-600 hover:text-slate-900"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onSetLang("en")}
              className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
                lang === "en"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : isLight
                  ? "text-slate-600 hover:text-slate-900"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition sm:h-9 sm:w-9 ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            {isLight ? (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            ) : (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            )}
          </button>

          {/* YouTube Channel CTA (compact icon on small phones, pill on sm+) */}
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open YouTube Channel"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-red-600 px-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-500 sm:h-9 sm:px-3.5"
          >
            <span className="hidden sm:inline">YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
