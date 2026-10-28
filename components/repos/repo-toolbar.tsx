"use client";

import { ChevronDown, LayoutGrid, List, Search, X } from "lucide-react";
import { languageColor } from "./language-colors";

export type SortKey = "stars" | "updated" | "forks" | "name";
export type ViewMode = "grid" | "list";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "stars", label: "Most stars" },
  { value: "updated", label: "Recently pushed" },
  { value: "forks", label: "Most forks" },
  { value: "name", label: "Name (A–Z)" },
];

type RepoToolbarProps = {
  search: string;
  onSearchChange: (v: string) => void;
  sort: SortKey;
  onSortChange: (v: SortKey) => void;
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  languages: { name: string; count: number }[];
  /** null = "All" */
  activeLanguage: string | null;
  onLanguageChange: (v: string | null) => void;
  resultCount: number;
};

const chip = (active: boolean) =>
  `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${
    active
      ? "border-primary bg-primary/15 text-foreground"
      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
  }`;

export const RepoToolbar = ({
  search,
  onSearchChange,
  sort,
  onSortChange,
  view,
  onViewChange,
  languages,
  activeLanguage,
  onLanguageChange,
  resultCount,
}: RepoToolbarProps) => (
  <div className="space-y-3">
    <div className="flex flex-col gap-3 sm:flex-row">
      {/* Search */}
      <label className="relative flex-1">
        <span className="sr-only">Search repositories</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Find a repository…"
          className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-9 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:border-primary focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_20%,transparent)]"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        )}
      </label>

      <div className="flex gap-3">
        {/* Sort */}
        <label className="relative flex-1 sm:flex-none">
          <span className="sr-only">Sort repositories</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="h-10 w-full appearance-none rounded-lg border border-input bg-card pl-3 pr-9 text-sm outline-none focus:border-primary sm:w-44"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </label>

        {/* View toggle */}
        <div
          className="inline-flex rounded-lg border border-border bg-card p-0.5"
          role="group"
          aria-label="Layout"
        >
          {(
            [
              { v: "grid", icon: LayoutGrid, label: "Grid view" },
              { v: "list", icon: List, label: "List view" },
            ] as const
          ).map(({ v, icon: Icon, label }) => (
            <button
              key={v}
              type="button"
              onClick={() => onViewChange(v)}
              aria-label={label}
              aria-pressed={view === v}
              className={`inline-flex size-9 items-center justify-center rounded-md transition-colors ${
                view === v
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </div>

    {/* Language chips */}
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0">
      <button
        type="button"
        onClick={() => onLanguageChange(null)}
        className={chip(activeLanguage === null)}
      >
        All
      </button>
      {languages.map((l) => (
        <button
          key={l.name}
          type="button"
          onClick={() => onLanguageChange(l.name)}
          className={chip(activeLanguage === l.name)}
        >
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: languageColor(l.name) }}
          />
          {l.name}
          <span className="text-xs text-muted-foreground">{l.count}</span>
        </button>
      ))}
    </div>

    <p className="text-sm text-muted-foreground" aria-live="polite">
      {resultCount} {resultCount === 1 ? "repository" : "repositories"}
    </p>
  </div>
);

export default RepoToolbar;
