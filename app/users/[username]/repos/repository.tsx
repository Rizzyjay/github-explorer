"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import Link from "next/link";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import type { Repo } from "@/src/types/types";
import ReposSkeleton from "@/components/repos/repos-skeleton";
import RepoList from "@/components/repos/repo-list";
import { useOnlineStatus } from "@/src/onlinestatus";

type Props = { username: string };

const Repository = ({ username }: Props) => {
  const isOnline = useOnlineStatus();

  const fetchRepo = async () => {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos`,
    );
    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
    return response.json();
  };

  const { data, isLoading } = useQuery<Repo[]>({
    queryKey: ["repos", username],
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

  if (isLoading) return <ReposSkeleton />;

  if (!Array.isArray(data))
    return (
      <div className="mx-auto flex w-full max-w-lg animate-fade-up flex-col items-center px-4 py-24 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <TriangleAlert className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-semibold">
          Couldn&apos;t load repositories
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong while fetching{" "}
          <span className="font-mono">@{username}</span>&apos;s repositories.
        </p>
        <Link
          href={`/users/${username}`}
          className="mt-6 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-110"
        >
          Back to profile
        </Link>
      </div>
    );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      {!isOnline && (
        <p
          role="status"
          className="mb-6 flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing previously loaded repositories.
        </p>
      )}

      <Link
        href={`/users/${username}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to profile
      </Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        <span className="gradient-text">{username}</span>&apos;s Repositories
      </h1>

      <div className="mt-6 space-y-6">
        <RepoList repos={data} view="grid" />
      </div>
    </div>
  );
};

export default Repository;
