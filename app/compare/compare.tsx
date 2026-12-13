"use client";
import {
  AlertTriangle,
  GitCompare,
  Loader2,
  TriangleAlert,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import type { User } from "@/src/types/types";
import Searchuser from "@/components/compare/searchuser";
import Searchuser2 from "@/components/compare/searchuser2";
import CompareTable from "./compare-table";
import { useOnlineStatus } from "@/src/onlinestatus";

const CompareSkeleton = () => (
  <div aria-busy="true" aria-label="Loading comparison" className="space-y-4">
    <div className="grid gap-4 md:grid-cols-2">
      <div className="skeleton h-36 rounded-2xl!" />
      <div className="skeleton h-36 rounded-2xl!" />
    </div>
    <div className="skeleton h-64 rounded-2xl!" />
  </div>
);

const Compare = () => {
  const isOnline = useOnlineStatus();
  const [userA, setUserA] = useState("");
  const [userB, setUserB] = useState("");
  const [editingUserA, setEditingUserA] = useState("");
  const [editingUserB, setEditingUserB] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    data: userAData,
    isPending,
    isError,
  } = useQuery<User>({
    queryKey: ["github-user", userA],
    queryFn: async () => {
      const res = await fetch(`/api/github/users/${encodeURIComponent(userA)}`);
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    },
    enabled: !!userA,
  });
  const {
    data: userBData,
    isPending: userBPending,
    isError: userBIsError,
  } = useQuery<User>({
    queryKey: ["github-user", userB],
    queryFn: async () => {
      const res = await fetch(`/api/github/users/${encodeURIComponent(userB)}`);
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    },
    enabled: !!userB,
  });
  useEffect(() => {
    console.log(userAData, userBData);
  }, [userA, userB]);

  const loading =
    isOnline && ((!!userA && isPending) || (!!userB && userBPending));
  const hasProblem = !!errorMessage || (isOnline && (isError || userBIsError));
  const showOffline = !isOnline && !(userAData && userBData);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <header className="animate-fade-up">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Compare <span className="gradient-text">developers</span>
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Enter two GitHub usernames to see how they stack up, side by side.
        </p>
      </header>

      <form
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingUserA || !editingUserB) {
            setErrorMessage("please enter both users");
            return;
          }
          setErrorMessage("");
          setUserA(editingUserA);
          setUserB(editingUserB);
        }}
        className="relative animate-fade-up overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6"
        style={{ animationDelay: "60ms" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-primary/8 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
        />

        <div className="relative grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <Searchuser userA={setEditingUserA} />
          <span className="gradient-ring inline-flex size-10 shrink-0 justify-self-center rounded-full p-px">
            <span className="inline-flex size-full items-center justify-center rounded-full bg-card font-mono text-xs font-semibold text-muted-foreground">
              VS
            </span>
          </span>
          <Searchuser2 userB={setEditingUserB} />
        </div>

        <div className="relative mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            Compares followers, repositories, gists and more.
          </p>
          <button
            type="submit"
            disabled={loading || !isOnline}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <GitCompare className="size-4" />
            )}
            {loading ? "Comparing…" : "Compare"}
          </button>
        </div>
      </form>

      {hasProblem && (
        <div
          role="alert"
          className="flex animate-fade-up items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
          <ul className="space-y-1 text-foreground/90">
            {errorMessage && <li>{errorMessage}</li>}
            {isOnline && isError && (
              <li>
                Couldn&apos;t load <span className="font-mono">@{userA}</span>.
                Check the spelling and try again.
              </li>
            )}
            {isOnline && userBIsError && (
              <li>
                Couldn&apos;t load <span className="font-mono">@{userB}</span>.
                Check the spelling and try again.
              </li>
            )}
          </ul>
        </div>
      )}

      {!isOnline && !showOffline && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing previously loaded results.
        </p>
      )}

      {showOffline ? (
        <div className="mx-auto flex w-full max-w-lg animate-fade-up flex-col items-center px-4 py-24 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <TriangleAlert className="size-7" />
          </span>
          <h2 className="mt-5 text-xl font-semibold">You are offline</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Please check your internet connection and try again.
          </p>
        </div>
      ) : !userA && !userB ? (
        <div className="flex animate-fade-up flex-col items-center rounded-2xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <GitCompare className="size-7" />
          </span>
          <p className="mt-4 font-medium">Nothing to compare yet</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Add two usernames above and press Compare to see followers,
            repositories and more side by side.
          </p>
        </div>
      ) : userA.trim().toLowerCase() === userB.trim().toLowerCase() ? (
        <div className="flex animate-fade-up items-start gap-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
            <AlertTriangle className="size-5" />
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-foreground">
              Can&apos;t compare the same user
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              You entered the same GitHub username for both developers. Enter
              two different usernames to compare their profiles.
            </p>
          </div>
        </div>
      ) : loading ? (
        <CompareSkeleton />
      ) : (
        <CompareTable userA={userAData} userB={userBData} />
      )}
    </div>
  );
};

export default Compare;
