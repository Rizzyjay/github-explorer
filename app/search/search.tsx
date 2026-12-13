"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Search as SearchIcon,
  SearchX,
  TriangleAlert,
  Loader2,
} from "lucide-react";

import { useQuer } from "../QueryContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import UserCard from "@/components/user-card";
import { useOnlineStatus } from "@/src/onlinestatus";

type SearchUser = {
  id: number;
  login: string;
  avatar_url: string;
  type: string;
};

type SearchResponse = {
  total_count: number;
  items: SearchUser[];
};

const PER_PAGE = 30;
const MAX_RESULTS = 1000; // GitHub search only exposes the first 1000

/* ------------------------------ UI states ------------------------------ */

const SearchSkeleton = () => (
  <div
    className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
    aria-busy="true"
    aria-label="Searching users"
  >
    {Array.from({ length: 9 }).map((_, i) => (
      <div key={i} className="skeleton h-18.5 rounded-xl!" />
    ))}
  </div>
);

const StateMessage = ({
  icon: Icon,
  tone = "muted",
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone?: "muted" | "destructive";
  title: string;
  children?: React.ReactNode;
}) => (
  <div className="mx-auto mt-16 flex max-w-md animate-fade-up flex-col items-center text-center">
    <span
      className={`inline-flex size-14 items-center justify-center rounded-2xl ${
        tone === "destructive"
          ? "bg-destructive/10 text-destructive"
          : "bg-muted text-muted-foreground"
      }`}
    >
      <Icon className="size-7" />
    </span>
    <p className="mt-4 font-medium">{title}</p>
    {children && (
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    )}
  </div>
);

const Search = () => {
  const { query } = useQuer();
  const isOnline = useOnlineStatus();
  const hasQuery = query.trim().length > 0;

  const fetchSearch = async (page: number): Promise<SearchResponse> => {
    const result = await fetch(
      `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=${PER_PAGE}&page=${page}`,
    );
    if (!result.ok) {
      throw new Error(`GitHub search failed (${result.status})`);
    }
    return result.json();
  };

  const {
    data,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    hasPreviousPage,
    fetchPreviousPage,
    isFetchingPreviousPage,
    isFetchPreviousPageError,
  } = useInfiniteQuery({
    queryKey: ["result", query],
    queryFn: ({ pageParam }) => fetchSearch(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      const max = Math.min(lastPage.total_count, MAX_RESULTS);
      return lastPageParam * PER_PAGE < max ? lastPageParam + 1 : undefined;
    },
    getPreviousPageParam: (_firstPage, _allPages, firstPageParam) =>
      firstPageParam > 1 ? firstPageParam - 1 : undefined,
    enabled: hasQuery,
    maxPages: 10,
    retry: false, // retries would burn through the rate limit
  });

  const users = data?.pages.flatMap((page) => page.items) ?? [];
  const total = data?.pages[0]?.total_count ?? 0;

  const pagerButton =
    "inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary px-4 text-sm font-medium transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="animate-fade-up">
        <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <SearchIcon className="size-4" />
          Search results
        </p>
        <h1 className="mt-2 break-all text-3xl font-semibold tracking-tight">
          {hasQuery ? (
            <>
              Users matching{" "}
              <span className="gradient-text">&ldquo;{query}&rdquo;</span>
            </>
          ) : (
            "Search GitHub users"
          )}
        </h1>
        {users.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
            Showing {users.length} of {total.toLocaleString("en-US")} users
          </p>
        )}
      </header>

      {!isOnline && data && (
        <p
          role="status"
          className="mt-6 flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing previously loaded results.
        </p>
      )}

      {!hasQuery ? (
        <StateMessage icon={SearchIcon} title="Start with a name">
          Type a username or keyword on the home page to find developers.
        </StateMessage>
      ) : !isOnline && !data ? (
        <StateMessage icon={TriangleAlert} title="You are offline">
          Please check your internet connection and try again.
        </StateMessage>
      ) : isLoading ? (
        <SearchSkeleton />
      ) : !data ? (
        <StateMessage
          icon={TriangleAlert}
          tone="destructive"
          title="Couldn't load results"
        >
          GitHub search allows about 10 requests per minute without a token, so
          wait a moment and try again.
        </StateMessage>
      ) : users.length === 0 ? (
        <StateMessage icon={SearchX} title="No users found">
          Nothing matched &ldquo;{query}&rdquo;. Check the spelling or try a
          shorter keyword.
        </StateMessage>
      ) : (
        <div className="mt-8">
          {hasPreviousPage && (
            <div className="mb-4 flex justify-center">
              <button
                type="button"
                onClick={() => fetchPreviousPage()}
                disabled={isFetchingPreviousPage || !isOnline}
                className={pagerButton}
              >
                {isFetchingPreviousPage ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ChevronUp className="size-4" />
                )}
                Load previous
              </button>
            </div>
          )}

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((u, i) => (
              <li key={u.id}>
                <UserCard
                  href={`/users/${u.login}`}
                  login={u.login}
                  avatarUrl={u.avatar_url}
                  type={u.type}
                  delay={Math.min(i, 12) * 25}
                />
              </li>
            ))}
          </ul>

          {(isFetchNextPageError || isFetchPreviousPageError) && (
            <p
              role="alert"
              className="mt-6 text-center text-sm text-destructive"
            >
              Couldn&apos;t load that page. Wait a moment and try again.
            </p>
          )}

          <div className="mt-8 flex justify-center">
            {hasNextPage ? (
              <button
                type="button"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage || !isOnline}
                className={pagerButton}
              >
                {isFetchingNextPage ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ChevronDown className="size-4" />
                )}
                {isFetchingNextPage ? "Loading…" : "Load more"}
              </button>
            ) : (
              <p className="text-sm text-muted-foreground">
                You&apos;ve reached the end of the results.
              </p>
            )}
          </div>
        </div>
      )}

      {hasQuery && (
        <div className="mt-10">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            &larr; New search
          </Link>
        </div>
      )}
    </div>
  );
};

export default Search;
