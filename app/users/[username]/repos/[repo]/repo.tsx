"use client";

import React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CalendarDays,
  Eye,
  ExternalLink,
  GitBranch,
  GitFork,
  HardDrive,
  Link as LinkIcon,
  Scale,
  Star,
  TriangleAlert,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import type { Repo as RepoType } from "@/src/types/types";
import RepoDetailSkeleton from "@/components/repos/repo-detail-skeleton";
import {
  formatCount,
  languageColor,
  timeAgo,
} from "@/components/repos/language-colors";
import { GithubIcon } from "@/components/github-icon";
import { useOnlineStatus } from "@/src/onlinestatus";

type Props = {
  username: string;
  repo: string;
};

/* ------------------------------ UI helpers ------------------------------ */

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// GitHub reports repo size in KB
const fmtSize = (kb: number) =>
  kb < 1024
    ? `${kb} KB`
    : kb < 1024 * 1024
      ? `${(kb / 1024).toFixed(1)} MB`
      : `${(kb / 1024 / 1024).toFixed(1)} GB`;

const StatCard = ({
  icon: Icon,
  label,
  value,
  delay,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
  delay: number;
}) => (
  <div
    className="animate-fade-up rounded-xl border border-border bg-card p-5"
    style={{ animationDelay: `${delay}ms` }}
  >
    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Icon className="size-4" />
    </span>
    <p className="mt-4 text-2xl font-semibold tracking-tight">
      {formatCount(value)}
    </p>
    <p className="text-sm text-muted-foreground">{label}</p>
  </div>
);

const DetailRow = ({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <dt className="flex items-center gap-2.5 text-sm text-muted-foreground">
      <Icon className="size-4" />
      {label}
    </dt>
    <dd className="text-right text-sm font-medium">{children}</dd>
  </div>
);

/* -------------------------------- Component ------------------------------- */

const Repo = ({ repo, username }: Props) => {
  const isOnline = useOnlineStatus();

  const fetchRepo = async () => {
    const response = await fetch(
      `https://api.github.com/repos/${username}/${repo}`,
    );

    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);

    return response.json();
  };

  const { data, isLoading } = useQuery<RepoType>({
    queryKey: ["repo", username, repo],
    queryFn: fetchRepo,
  });

  if (!isOnline && !data)
    return (
      <div className="mx-auto flex w-full max-w-lg animate-fade-up flex-col items-center px-4 py-24 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <TriangleAlert className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-semibold">You are offline</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please check your internet connection and try again.
        </p>
      </div>
    );

  if (isLoading) return <RepoDetailSkeleton />;

  if (!data?.full_name)
    return (
      <div className="mx-auto flex w-full max-w-lg animate-fade-up flex-col items-center px-4 py-24 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <TriangleAlert className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-semibold">
          Couldn&apos;t load this repository
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <span className="font-mono">
            {username}/{repo}
          </span>{" "}
          may not exist, or the request failed.
        </p>
        <Link
          href={`/users/${username}/repos`}
          className="mt-6 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-110"
        >
          Back to repositories
        </Link>
      </div>
    );

  const homepage = data.homepage
    ? /^https?:\/\//.test(data.homepage)
      ? data.homepage
      : `https://${data.homepage}`
    : null;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      {!isOnline && (
        <p
          role="status"
          className="mb-6 flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing previously loaded details.
        </p>
      )}

      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <Link
          href={`/users/${username}`}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          {username}
        </Link>
        <span>/</span>
        <Link
          href={`/users/${username}/repos`}
          className="transition-colors hover:text-foreground"
        >
          Repositories
        </Link>
      </nav>

      {/* Header */}
      <header className="mt-6 animate-fade-up">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="break-all text-3xl font-semibold tracking-tight">
            <span className="text-muted-foreground">{data.owner.login} /</span>{" "}
            <span className="gradient-text">{data.name}</span>
          </h1>
          {data.fork && (
            <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
              Fork
            </span>
          )}
          {data.archived && (
            <span className="rounded-full border border-warning/40 px-2.5 py-0.5 text-xs text-warning">
              Archived
            </span>
          )}
        </div>

        <p className="mt-3 max-w-2xl text-pretty text-foreground/90">
          {data.description ?? (
            <span className="text-muted-foreground">
              No description provided.
            </span>
          )}
        </p>

        {data.topics?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {data.topics.map((t) => (
              <li
                key={t}
                className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={data.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition hover:brightness-110"
          >
            <GithubIcon className="size-4" />
            View on GitHub
            <ExternalLink className="size-3.5" />
          </a>
          {homepage && (
            <a
              href={homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 text-sm font-medium transition-colors hover:bg-accent"
            >
              <LinkIcon className="size-4" />
              Homepage
            </a>
          )}
        </div>
      </header>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={Star}
          label="Stars"
          value={data.stargazers_count}
          delay={60}
        />
        <StatCard
          icon={GitFork}
          label="Forks"
          value={data.forks_count}
          delay={120}
        />
        <StatCard
          icon={Eye}
          label="Watching"
          value={data.subscribers_count ?? 0}
          delay={180}
        />
        <StatCard
          icon={TriangleAlert}
          label="Open issues"
          value={data.open_issues_count}
          delay={240}
        />
      </section>

      {/* Details */}
      <section
        className="mt-4 animate-fade-up rounded-xl border border-border bg-card px-5 py-2"
        style={{ animationDelay: "300ms" }}
      >
        <h2 className="pb-1 pt-3 text-sm font-medium">About this repository</h2>
        <dl className="divide-y divide-border">
          <DetailRow icon={GitBranch} label="Primary language">
            <span className="inline-flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: languageColor(data.language) }}
              />
              {data.language ?? "Not detected"}
            </span>
          </DetailRow>
          <DetailRow icon={GitBranch} label="Default branch">
            <span className="font-mono">{data.default_branch}</span>
          </DetailRow>
          <DetailRow icon={Scale} label="License">
            {data.license?.name ?? "None"}
          </DetailRow>
          <DetailRow icon={HardDrive} label="Size">
            {fmtSize(data.size)}
          </DetailRow>
          <DetailRow icon={CalendarDays} label="Created">
            {fmtDate(data.created_at)}
          </DetailRow>
          <DetailRow icon={CalendarDays} label="Last push">
            {timeAgo(data.pushed_at)}
          </DetailRow>
        </dl>
      </section>
    </div>
  );
};

export default Repo;
