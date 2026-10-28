import type { ReactNode } from "react";
import { SearchX } from "lucide-react";
import RepoCard from "./repo-card";
import type { Repo } from "@/src/types/types";

type RepoListProps = {
  repos: Repo[];
  view: "grid" | "list";
  onClearFilters?: () => void;
  renderActions?: (repo: Repo) => ReactNode;
};

export const RepoList = ({
  repos,
  view,
  onClearFilters,
  renderActions,
}: RepoListProps) => {
  if (repos.length === 0) {
    return (
      <div className="flex animate-fade-up flex-col items-center py-20 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <SearchX className="size-7" />
        </span>
        <p className="mt-4 font-medium">No repositories match</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try a different search or language.
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 inline-flex h-9 items-center rounded-lg border border-border bg-secondary px-3 text-sm font-medium transition-colors hover:bg-accent"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <ul
      className={
        view === "grid" ? "grid gap-4 sm:grid-cols-2" : "flex flex-col gap-3"
      }
    >
      {repos.map((repo, i) => (
        <li key={repo.id} className="flex">
          <div className="w-full">
            <RepoCard
              repo={repo}
              view={view}
              delay={Math.min(i, 10) * 25}
              actions={renderActions?.(repo)}
            />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default RepoList;
