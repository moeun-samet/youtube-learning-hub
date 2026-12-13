"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Language = "km" | "en";
export type ThemeMode = "dark" | "light";

interface PersistedLearningState {
  completedIds: string[];
  bookmarkedIds: string[];
  notes: Record<string, string>;
  quizPassedIds: string[];
  lastWatchedId: string | null;
  lang: Language;
  theme: ThemeMode;
}

const STORAGE_KEY = "samet-academy-progress-v1";

const DEFAULT_STATE: PersistedLearningState = {
  completedIds: [],
  bookmarkedIds: [],
  notes: {},
  quizPassedIds: [],
  lastWatchedId: null,
  lang: "km",
  theme: "dark",
};

let cachedRaw: string | null = null;
let cachedSnapshot: PersistedLearningState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function readSnapshot(): PersistedLearningState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = DEFAULT_STATE;
    } else {
      const parsed = JSON.parse(raw) as Partial<PersistedLearningState>;
      cachedSnapshot = { ...DEFAULT_STATE, ...parsed };
    }
  } catch {
    cachedSnapshot = DEFAULT_STATE;
  }
  return cachedSnapshot;
}

function writeSnapshot(
  updater: (prev: PersistedLearningState) => PersistedLearningState
) {
  const next = updater(readSnapshot());
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedSnapshot = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    cachedSnapshot = next;
  }
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLearningState() {
  const state = useSyncExternalStore(
    subscribe,
    readSnapshot,
    () => DEFAULT_STATE
  );

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === "light") {
      root.classList.add("light");
      document.body.classList.remove("bg-slate-950", "text-slate-100");
      document.body.classList.add("bg-slate-50", "text-slate-900");
    } else {
      root.classList.remove("light");
      document.body.classList.remove("bg-slate-50", "text-slate-900");
      document.body.classList.add("bg-slate-950", "text-slate-100");
    }
  }, [state.theme]);

  const toggleComplete = useCallback((id: string) => {
    writeSnapshot((prev) => {
      const exists = prev.completedIds.includes(id);
      return {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((x) => x !== id)
          : [...prev.completedIds, id],
      };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    writeSnapshot((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((x) => x !== id)
          : [...prev.bookmarkedIds, id],
      };
    });
  }, []);

  const saveNote = useCallback((id: string, text: string) => {
    writeSnapshot((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [id]: text,
      },
    }));
  }, []);

  const markQuizPassed = useCallback((id: string) => {
    writeSnapshot((prev) => {
      if (prev.quizPassedIds.includes(id)) return prev;
      return {
        ...prev,
        quizPassedIds: [...prev.quizPassedIds, id],
      };
    });
  }, []);

  const setLastWatched = useCallback((id: string) => {
    writeSnapshot((prev) => {
      if (prev.lastWatchedId === id) return prev;
      return {
        ...prev,
        lastWatchedId: id,
      };
    });
  }, []);

  const setLang = useCallback((lang: Language) => {
    writeSnapshot((prev) => ({ ...prev, lang }));
  }, []);

  const toggleTheme = useCallback(() => {
    writeSnapshot((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  return {
    ...state,
    toggleComplete,
    toggleBookmark,
    saveNote,
    markQuizPassed,
    setLastWatched,
    setLang,
    toggleTheme,
  };
}
