"use client";

import React, { useState } from "react";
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
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import UserCard from "@/components/user-card";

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

/* -------------------------------- Component ------------------------------- */

const Search = () => {
  const [res, setRes] = useState();
  const loadPrev = () => {};
  const { query } = useQuer();
  const fetchSearch = async (t: number) => {
    const page = 1;
    const result = await fetch(
      `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=30&page=${t}`,
    );
    return result.ok ? result.json() : console.error("error in loading data");
  };
  const {
    data,
    hasNextPage,
    isLoading,
    isError,
    fetchNextPage,
    isFetchingNextPage,
    hasPreviousPage,
    fetchPreviousPage,
    isFetchingPreviousPage,
  } = useInfiniteQuery({
    queryKey: ["result", query],
    queryFn: ({ pageParam }) => {
      return fetchSearch(pageParam);
    },
    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const loaded = allPages.flatMap((page) => page.items).length;
      const max = Math.min(lastPage.total_count, 1000);
      return loaded < max ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: query.trim().length > 0,
    maxPages: 10,
  });
  const users: SearchUser[] =
    data?.pages.flatMap((page: SearchResponse) => page.items) ?? [];
  const total: number = data?.pages[0]?.total_count ?? 0;
  const hasQuery = query.trim().length > 0;

  const pagerButton =
    "inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary px-4 text-sm font-medium transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      {/* Header */}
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

      {/* Body */}
      {!hasQuery ? (
        <StateMessage icon={SearchIcon} title="Start with a name">
          Type a username or keyword on the home page to find developers.
        </StateMessage>
      ) : isLoading ? (
        <SearchSkeleton />
      ) : isError || !data ? (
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
                disabled={isFetchingPreviousPage}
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

          <div className="mt-8 flex justify-center">
            {hasNextPage ? (
              <button
                type="button"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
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
