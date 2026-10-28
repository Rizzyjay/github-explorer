import type { ReactNode } from "react";
import { BookMarked, GitFork, Star } from "lucide-react";
import { formatCount, languageColor, timeAgo } from "./language-colors";
import type { Repo } from "@/src/types/types";
import Link from "next/link";

type RepoCardProps = {
  repo: Repo;
  view?: "grid" | "list";
  /** Internal detail route; falls back to the GitHub URL */
  href?: string;
  /** Slot for a bookmark/favorite button */
  actions?: ReactNode;
  delay?: number;
};

export const RepoCard = ({
  repo,
  view = "grid",
  href = `/users/${repo.owner.login}/repos/${repo.name}`,
  actions,
  delay = 0,
}: RepoCardProps) => {
  const isList = view === "list";
  const topics = repo.topics ?? [];

  return (
    <article
      className={`group animate-fade-up rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50 ${
        isList
          ? "flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          : "flex flex-col gap-3"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <BookMarked className="size-4 shrink-0 text-muted-foreground" />
          {href ? (
            <Link
              href={href}
              className="truncate font-semibold text-primary hover:underline"
            >
              {repo.name}
            </Link>
          ) : (
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate font-semibold text-primary hover:underline"
            >
              {repo.name}
            </a>
          )}
          {repo.fork && (
            <span className="rounded-full border border-border px-2 py-px text-[11px] text-muted-foreground">
              Fork
            </span>
          )}
          {repo.archived && (
            <span className="rounded-full border border-warning/40 px-2 py-px text-[11px] text-warning">
              Archived
            </span>
          )}
          {actions && <div className="ml-auto shrink-0">{actions}</div>}
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {repo.description ?? "No description provided."}
        </p>

        {topics.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {topics.slice(0, 3).map((t) => (
              <li
                key={t}
                className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                {t}
              </li>
            ))}
            {topics.length > 3 && (
              <li className="rounded-full px-1.5 py-0.5 text-xs text-muted-foreground">
                +{topics.length - 3}
              </li>
            )}
          </ul>
        )}
      </div>

      <ul
        className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground ${
          isList ? "sm:w-60 sm:shrink-0 sm:justify-end" : "mt-auto"
        }`}
      >
        <li className="flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: languageColor(repo.language) }}
          />
          {repo.language ?? "Other"}
        </li>
        <li className="flex items-center gap-1">
          <Star className="size-3.5" />
          {formatCount(repo.stargazers_count)}
        </li>
        <li className="flex items-center gap-1">
          <GitFork className="size-3.5" />
          {formatCount(repo.forks_count)}
        </li>
        <li className={isList ? "w-full text-right" : ""}>
          Pushed {timeAgo(repo.pushed_at)}
        </li>
      </ul>
    </article>
  );
};

export default RepoCard;
