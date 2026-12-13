"use client";
import Link from "next/link";
import type { User } from "@/src/types/types";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Followers as FollowerType } from "@/src/types/types";
import { ArrowLeft, TriangleAlert, UsersRound } from "lucide-react";
import UserCard from "@/components/user-card";
import FollowersSkeleton from "@/components/followers-skeleton";
import { useOnlineStatus } from "@/src/onlinestatus";

type Props = {
  username: string;
};
const Followers = ({ username }: Props) => {
  const fetchFollowers = async () => {
    const response = await fetch(
      `https://api.github.com/users/${username}/followers`,
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    return response.json();
  };
  const { data, isError, isLoading, isLoadingError } = useQuery({
    queryKey: ["followers", username],
    queryFn: fetchFollowers,
  });
  console.log(data);

  if (!useOnlineStatus()) {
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
  }

  if (isLoading) return <FollowersSkeleton />;
  if (isLoadingError) return <FollowersSkeleton />;
  if (isError)
    return (
      <div className="mx-auto flex w-full max-w-lg animate-fade-up flex-col items-center px-4 py-24 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <TriangleAlert className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-semibold">
          Couldn&apos;t load followers
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong while fetching{" "}
          <span className="font-mono">@{username}</span>&apos;s followers.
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
      <Link
        href={`/users/${username}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to profile
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          <span className="gradient-text">{username}</span>&apos;s Followers
        </h1>
        <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs text-muted-foreground"></span>
      </div>

      {data.length === 0 ? (
        <div className="mt-16 flex animate-fade-up flex-col items-center text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <UsersRound className="size-7" />
          </span>
          <p className="mt-4 font-medium">No followers yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            When someone follows @{username}, they&apos;ll show up here.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((d: User, i: number) => (
            <li key={d.id}>
              <UserCard
                href={`/users/${d.login}`}
                login={d.login}
                avatarUrl={d.avatar_url}
                type={d.type}
                delay={Math.min(i, 12) * 25}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Followers;
