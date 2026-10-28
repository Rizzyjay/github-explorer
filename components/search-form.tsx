"use client";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import type { ComponentProps, SubmitEventHandler } from "react";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { useQuer } from "@/app/QueryContext";

type SearchFormProps = {
  onSubmit?: SubmitEventHandler<HTMLFormElement>;
  isLoading?: boolean;
  /** Passed straight to the <input>: value, onChange, name, etc. */
  inputProps?: ComponentProps<"input">;
};

export const SearchForm = ({
  onSubmit,
  isLoading,
  inputProps,
}: SearchFormProps) => {
  const { query, setQuery } = useQuer();
  const router = useRouter();
  return (
    <form
      onChange={(e) => {
        setQuery(e.target.value);
      }}
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/search");
      }}
      role="search"
      className="group relative w-full rounded-xl p-px transition-shadow focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_18%,transparent)]"
    >
      {/* Gradient border that shows on focus */}
      <span
        aria-hidden
        className="gradient-ring absolute inset-0 rounded-xl opacity-40 transition-opacity group-focus-within:opacity-100"
      />
      <div className="relative flex items-center gap-2 rounded-[11px] bg-card px-3 py-2">
        <Search className="size-5 shrink-0 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search a GitHub username…"
          autoComplete="off"
          spellCheck={false}
          aria-label="GitHub username"
          className="h-10 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          {...inputProps}
        />
        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:block">
          Enter
        </kbd>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <>
              Search <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
