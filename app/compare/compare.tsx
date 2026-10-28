"use client";

import type { ComponentProps } from "react";
import { ArrowRight, RefreshCw, Search, TriangleAlert } from "lucide-react";
import type { User } from "@/src/types/types";

const accents = {
  a: {
    text: "text-primary",
    dot: "bg-primary",
    ring: "from-primary to-primary/30",
  },
  b: {
    text: "text-violet",
    dot: "bg-violet",
    ring: "from-violet to-violet/30",
  },
};

type CompareSlotProps = {
  label: string;
  accent: "a" | "b";
  user?: User | null;
  isLoading?: boolean;
  /** Message shown under the search box, e.g. "User not found" */
  error?: string | null;
  onSubmit?: ComponentProps<"form">["onSubmit"];
  /** Passed straight to the <input>: value, onChange, name, etc. */
  inputProps?: ComponentProps<"input">;
  /** Called by the "Change" button */
  onClear?: () => void;
};

const Label = ({
  accent,
  children,
}: {
  accent: "a" | "b";
  children: string;
}) => (
  <span
    className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide ${accents[accent].text}`}
  >
    <span className={`size-2 rounded-full ${accents[accent].dot}`} />
    {children}
  </span>
);

export const CompareSlot = ({
  label,
  accent,
  user,
  isLoading,
  error,
  onSubmit,
  inputProps,
  onClear,
}: CompareSlotProps) => {
  if (isLoading)
    return (
      <div
        className="rounded-2xl border border-border bg-card p-5"
        aria-busy="true"
        aria-label={`Loading ${label}`}
      >
        <div className="skeleton h-4 w-24" />
        <div className="mt-5 flex items-center gap-4">
          <div className="skeleton size-16 rounded-full!" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-5 w-40" />
            <div className="skeleton h-4 w-28" />
          </div>
        </div>
        <div className="skeleton mt-5 h-4 w-full" />
      </div>
    );

  if (user)
    return (
      <div className="animate-fade-up rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <Label accent={accent}>{label}</Label>
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <RefreshCw className="size-3.5" />
              Change
            </button>
          )}
        </div>

        <div className="mt-4 flex items-center gap-4">
          <span
            className={`shrink-0 rounded-full bg-linear-to-br p-0.5 ${accents[accent].ring}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.avatar_url}
              alt={`${user.login}'s avatar`}
              width={64}
              height={64}
              className="size-16 rounded-full border-2 border-card bg-card object-cover"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold">
              {user.name ?? user.login}
            </p>
            <p className="truncate font-mono text-sm text-muted-foreground">
              @{user.login}
            </p>
          </div>
        </div>

        <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">
          {user.bio ?? "No bio available."}
        </p>
      </div>
    );

  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/50 p-5">
      <Label accent={accent}>{label}</Label>

      <form onSubmit={onSubmit} role="search" className="mt-4">
        <div className="flex items-center gap-2 rounded-xl border border-input bg-background px-3 py-1.5 transition-shadow focus-within:border-primary focus-within:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_20%,transparent)]">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            placeholder="GitHub username…"
            autoComplete="off"
            spellCheck={false}
            aria-label={`${label} username`}
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            {...inputProps}
          />
          <button
            type="submit"
            aria-label="Add developer"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:brightness-110"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </form>

      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-1.5 text-sm text-destructive"
        >
          <TriangleAlert className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
};

export default CompareSlot;
