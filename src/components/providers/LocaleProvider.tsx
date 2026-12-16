"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  cv,
  certificates,
  education,
  interests,
  profile as profileEn,
  projects as projectsEn,
  skillGroups as skillGroupsEn,
  stats as statsEn,
  type Interest,
  type Profile,
  type Project,
  type SkillGroup,
  type Stat,
} from "@/data/cv";
import {
  certificatesVi,
  educationVi,
  interestsVi,
  profileVi,
  projectVi,
  skillGroupsVi,
  statsVi,
} from "@/data/cv.vi";
import { ui, type UiKey } from "@/data/ui";

export type Locale = "en" | "vi";

const STORAGE_KEY = "portfolio:locale";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggle: () => void;
  /** Translate a UI chrome string. */
  t: (key: UiKey) => string;
  /** CV-derived content, merged with the Vietnamese overlay when active. */
  content: {
    profile: Profile;
    skillGroups: SkillGroup[];
    projects: Project[];
    education: typeof education;
    certificates: typeof certificates;
    interests: Interest[];
    stats: Stat[];
    cv: typeof cv;
  };
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Shallow-merge a Vietnamese overlay over the English content. */
function mergeProject(base: Project, overlay: Partial<Project> | undefined): Project {
  if (!overlay) return base;
  return {
    ...base,
    ...overlay,
    // Nested arrays need their own merge so an English-only field survives.
    image: { ...base.image, ...overlay.image },
    stack: overlay.stack ?? base.stack,
    flow: overlay.flow ?? base.flow,
    gallery: overlay.gallery ?? base.gallery,
  };
}

/** Reads the saved locale from storage without an effect-driven setState. */
function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio:locale", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio:locale", onChange);
  };
}

function readStoredLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "vi" ? "vi" : "en";
  } catch {
    return "en";
  }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Server render and the first client render both use "en"; the stored value
  // is swapped in immediately after hydration (see the effect below).
  const stored = useSyncExternalStore(
    subscribeToStorage,
    readStoredLocale,
    () => "en" as Locale,
  );
  const [override, setOverride] = useState<Locale | null>(null);
  const locale = override ?? stored;

  const setLocaleState = useCallback((next: Locale) => {
    setOverride(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event("portfolio:locale"));
    } catch {
      /* Non-fatal: the switch still applies for this session. */
    }
  }, []);

  // Keep the document language in sync for screen readers and search engines.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = setLocaleState;

  const toggle = useCallback(() => {
    setLocaleState(locale === "en" ? "vi" : "en");
  }, [locale, setLocaleState]);

  const value = useMemo<LocaleContextValue>(() => {
    const isVi = locale === "vi";

    const content: LocaleContextValue["content"] = {
      profile: isVi ? { ...profileEn, ...profileVi } : profileEn,
      skillGroups: isVi
        ? skillGroupsEn.map((group) => ({
            ...group,
            label: skillGroupsVi[group.id]?.label ?? group.label,
            note: skillGroupsVi[group.id]?.note ?? group.note,
          }))
        : skillGroupsEn,
      projects: isVi
        ? projectsEn.map((project) => mergeProject(project, projectVi[project.slug]))
        : projectsEn,
      education: isVi
        ? education.map((entry, index) => ({ ...entry, ...educationVi[index] }))
        : education,
      certificates: isVi
        ? certificates.map((entry, index) => ({ ...entry, ...certificatesVi[index] }))
        : certificates,
      interests: isVi
        ? interests.map((item) => ({ ...item, label: interestsVi[item.icon] ?? item.label }))
        : interests,
      stats: isVi
        ? statsEn.map((stat) => ({ ...stat, label: statsVi[stat.label] ?? stat.label }))
        : statsEn,
      cv,
    };

    return {
      locale,
      setLocale,
      toggle,
      t: (key) => ui[locale][key] ?? ui.en[key],
      content,
    };
  }, [locale, setLocale, toggle]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside <LocaleProvider>");
  }
  return context;
}
