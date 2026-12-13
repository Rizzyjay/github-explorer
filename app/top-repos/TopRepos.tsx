"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { TriangleAlert } from "lucide-react";
import { useOnlineStatus } from "@/src/onlinestatus";

// ---------- Config ----------

const CATEGORIES = [
  { label: "JavaScript", query: "language:javascript" },
  { label: "TypeScript", query: "language:typescript" },
  { label: "Python", query: "language:python" },
  { label: "Go", query: "language:go" },
  { label: "Rust", query: "language:rust" },
  { label: "React", query: "topic:react" },
  { label: "Machine Learning", query: "topic:machine-learning" },
  {
    label: "Trending (this year)",
    query: `created:>${new Date().getFullYear()}-01-01`,
  },
];

// ---------- Types ----------

type Repo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  owner: { login: string };
};

class RateLimitError extends Error {
  constructor() {
    super("rate_limited");
    this.name = "RateLimitError";
  }
}

// ---------- Fetching ----------

async function fetchTopRepos(query: string): Promise<Repo[]> {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(
    query,
  )}&sort=stars&order=desc&per_page=12`;

  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (res.status === 403 || res.status === 429) throw new RateLimitError();
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

  const data = await res.json();
  return data.items as Repo[];
}

// ---------- Component ----------

export default function TopRepos() {
  const router = useRouter();
  const params = useSearchParams();
  const isOnline = useOnlineStatus();

  const active =
    CATEGORIES.find((c) => c.label === params.get("category")) ?? CATEGORIES[0];

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["top-repos", active.query],
    queryFn: () => fetchTopRepos(active.query),
    staleTime: 1000 * 60 * 5,
    retry: (count, err) => !(err instanceof RateLimitError) && count < 1,
  });

  const selectCategory = (label: string) => {
    router.push(`/top-repos?category=${encodeURIComponent(label)}`);
  };

  return (
    <>
      {/* Category chips: swipe on phones, wrap on larger screens */}
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {CATEGORIES.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => selectCategory(c.label)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition sm:py-1.5 ${
              c.label === active.label
                ? "border-transparent bg-linear-to-r from-blue-500 to-purple-500 text-white"
                : "border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-500 dark:border-[#30363d] dark:text-[#8b949e] dark:hover:text-[#58a6ff]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Offline, nothing cached */}
      {!isOnline && !data && (
        <div className="mx-auto flex w-full max-w-lg flex-col items-center px-4 py-16 text-center sm:py-24">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-500 dark:bg-[#161b22] dark:text-[#8b949e]">
            <TriangleAlert className="size-7" />
          </span>
          <h2 className="mt-5 text-xl font-semibold">You are offline</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-[#8b949e]">
            Please check your internet connection and try again.
          </p>
        </div>
      )}

      {/* Offline, showing cached results */}
      {!isOnline && data && (
        <p
          role="status"
          className="mb-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 p-4 text-sm text-gray-600 dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e]"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing previously loaded results.
        </p>
      )}

      {/* Loading */}
      {isOnline && isLoading && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-[#30363d] dark:bg-[#161b22]"
            />
          ))}
        </div>
      )}

      {/* Errors */}
      {isOnline && isError && error instanceof RateLimitError && (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-700 sm:flex-row sm:items-center sm:justify-between dark:text-amber-300">
          <span>
            Too many requests. GitHub limits search, so try again in a minute.
          </span>
          <button
            type="button"
            onClick={() => refetch()}
            className="shrink-0 py-1 underline"
          >
            Retry
          </button>
        </div>
      )}

      {isOnline && isError && !(error instanceof RateLimitError) && (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between dark:text-red-300">
          <span>Something went wrong loading repositories.</span>
          <button
            type="button"
            onClick={() => refetch()}
            className="shrink-0 py-1 underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {data && data.length === 0 && (
        <p className="py-10 text-center text-gray-600 dark:text-[#8b949e]">
          No repositories found for this category.
        </p>
      )}

      {/* Results */}
      {data && data.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {data.map((repo) => (
            <div key={repo.id} className="min-w-0">
              {/* Adjust this href to match your repo detail route */}
              <Link
                href={`/users/${repo.owner.login}/repos/${repo.name}`}
                className="group flex h-full flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-500/60 hover:shadow-lg sm:p-5 dark:border-[#30363d] dark:bg-[#161b22]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 wrap-anywhere font-semibold text-blue-600 group-hover:underline dark:text-[#58a6ff]">
                    {repo.full_name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-yellow-400/10 px-2.5 py-0.5 text-xs font-medium text-yellow-600 dark:text-yellow-400">
                    ★ {repo.stargazers_count.toLocaleString()}
                  </span>
                </div>

                <p className="line-clamp-2 min-h-10 wrap-anywhere text-sm text-gray-600 dark:text-[#8b949e]">
                  {repo.description ?? "No description provided."}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-[#8b949e]">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                      {repo.language}
                    </span>
                  )}
                  <span>⑂ {repo.forks_count.toLocaleString()}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
