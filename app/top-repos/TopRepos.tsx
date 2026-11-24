"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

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
      {/* Category chips */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {CATEGORIES.map((c) => (
          <button
            key={c.label}
            onClick={() => selectCategory(c.label)}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              c.label === active.label
                ? "border-transparent bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                : "border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-500 dark:border-[#30363d] dark:text-[#8b949e] dark:hover:text-[#58a6ff]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-[#30363d] dark:bg-[#161b22]"
            />
          ))}
        </div>
      )}

      {/* Errors */}
      {isError && error instanceof RateLimitError && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
          Too many requests. GitHub limits search, so try again in a minute.
          <button onClick={() => refetch()} className="ml-3 underline">
            Retry
          </button>
        </div>
      )}

      {isError && !(error instanceof RateLimitError) && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
          Something went wrong loading repositories.
          <button onClick={() => refetch()} className="ml-3 underline">
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {data && data.length === 0 && (
        <p className="text-gray-600 dark:text-[#8b949e]">
          No repositories found for this category.
        </p>
      )}

      {/* Results */}
      {data && data.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((repo) => (
            <div key={repo.id}>
              {/* Adjust this href to match your repo detail route */}
              <Link
                href={`/users/${repo.owner.login}/repos/${repo.name}`}
                className="group flex h-full flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-500/60 hover:shadow-lg dark:border-[#30363d] dark:bg-[#161b22]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-semibold text-blue-600 group-hover:underline dark:text-[#58a6ff]">
                    {repo.full_name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-yellow-400/10 px-2.5 py-0.5 text-xs font-medium text-yellow-600 dark:text-yellow-400">
                    ★ {repo.stargazers_count.toLocaleString()}
                  </span>
                </div>

                <p className="line-clamp-2 min-h-[2.5rem] text-sm text-gray-600 dark:text-[#8b949e]">
                  {repo.description ?? "No description provided."}
                </p>

                <div className="mt-auto flex items-center gap-4 text-xs text-gray-500 dark:text-[#8b949e]">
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
