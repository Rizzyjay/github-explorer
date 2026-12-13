"use client";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@/src/types/types";
import Link from "next/link";
import { useOnlineStatus } from "@/src/onlinestatus";
import {
  ArrowRight,
  AtSign,
  BookMarked,
  Building2,
  CalendarDays,
  ExternalLink,
  FileCode,
  Link as LinkIcon,
  MapPin,
  TriangleAlert,
  UserCheck,
  Users,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";

const fmt = (n: number) => n.toLocaleString("en-US");

const joined = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

const MetaItem = ({
  icon: Icon,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
}) => (
  <li className="flex items-center gap-1.5 text-sm text-muted-foreground">
    <Icon className="size-4 shrink-0" />
    {children}
  </li>
);

const StatCard = ({
  icon: Icon,
  label,
  value,
  href,
  delay,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
  href?: string;
  delay: number;
}) => {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4" />
        </span>
        {href && (
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight">{fmt(value)}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </>
  );

  const className =
    "group animate-fade-up rounded-xl border border-border bg-card p-5 transition-all";
  const style = { animationDelay: `${delay}ms` };

  return href ? (
    <Link
      href={href}
      className={`${className} hover:-translate-y-0.5 hover:border-primary/60`}
      style={style}
    >
      {body}
    </Link>
  ) : (
    <div className={className} style={style}>
      {body}
    </div>
  );
};

const ProfileSkeleton = () => (
  <div
    className="mx-auto w-full max-w-4xl px-4 py-8"
    aria-busy="true"
    aria-label="Loading profile"
  >
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="skeleton h-28 rounded-none!" />
      <div className="px-6 pb-6">
        <div className="skeleton -mt-14 size-28 rounded-full! border-4 border-card" />
        <div className="skeleton mt-4 h-7 w-48" />
        <div className="skeleton mt-2 h-4 w-32" />
        <div className="skeleton mt-5 h-4 w-full max-w-md" />
        <div className="skeleton mt-2 h-4 w-2/3 max-w-sm" />
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="skeleton h-32 rounded-xl!" />
      ))}
    </div>
  </div>
);

const ProfileError = ({
  username,
  message,
}: {
  username: string;
  message: string;
}) => (
  <div className="mx-auto flex w-full max-w-lg flex-1 animate-fade-up flex-col items-center justify-center px-4 py-24 text-center">
    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
      <TriangleAlert className="size-7" />
    </span>
    <h1 className="mt-5 text-xl font-semibold">
      Couldn&apos;t load <span className="font-mono">@{username}</span>
    </h1>
    <p className="mt-2 rounded-md border border-border bg-card px-3 py-2 font-mono text-sm text-muted-foreground">
      {message}
    </p>
    <Link
      href="/"
      className="mt-6 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-110"
    >
      Back to search
    </Link>
  </div>
);

/* -------------------------------- Component ------------------------------- */

export default function UserProfile({ username }: { username: string }) {
  const isOnline = useOnlineStatus();

  const { data, isPending, error } = useQuery<User>({
    queryKey: ["github-user", username],
    queryFn: async () => {
      const res = await fetch(
        `/api/github/users/${encodeURIComponent(username)}`,
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message ?? "Failed to fetch user");
      }

      return result;
    },
    enabled: Boolean(username),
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

  if (isPending) return <ProfileSkeleton />;

  if (!data)
    return (
      <ProfileError
        username={username}
        message={error?.message ?? "Failed to fetch user"}
      />
    );

  const blogUrl = data.blog
    ? /^https?:\/\//.test(data.blog)
      ? data.blog
      : `https://${data.blog}`
    : null;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      {!isOnline && (
        <p
          role="status"
          className="mb-4 flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground"
        >
          <TriangleAlert className="size-4 shrink-0" />
          You are offline. Showing the previously loaded profile.
        </p>
      )}

      <section className="animate-fade-up overflow-hidden rounded-2xl border border-border bg-card">
        <div className="h-28 bg-linear-to-r from-primary/30 via-violet/20 to-pink/20" />

        <div className="px-5 pb-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="gradient-ring -mt-14 w-fit rounded-full p-0.75">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.avatar_url}
                alt={`${data.login}'s avatar`}
                width={112}
                height={112}
                className="size-28 rounded-full border-4 border-card bg-card object-cover"
              />
            </div>

            <a
              href={data.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-border bg-secondary px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              View on GitHub
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div className="mt-4">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {data.name ?? data.login}
            </h1>
            <p className="font-mono text-sm text-muted-foreground">
              @{data.login}
            </p>
          </div>

          <p className="mt-4 max-w-2xl text-pretty text-foreground/90">
            {data.bio ?? (
              <span className="text-muted-foreground">No bio available.</span>
            )}
          </p>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {data.location && (
              <MetaItem icon={MapPin}>{data.location}</MetaItem>
            )}
            {data.company && (
              <MetaItem icon={Building2}>{data.company}</MetaItem>
            )}
            {blogUrl && (
              <MetaItem icon={LinkIcon}>
                <a
                  href={blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {data.blog!.replace(/^https?:\/\//, "")}
                </a>
              </MetaItem>
            )}
            {data.twitter_username && (
              <MetaItem icon={AtSign}>{data.twitter_username}</MetaItem>
            )}
            <MetaItem icon={CalendarDays}>
              Joined {joined(data.created_at)}
            </MetaItem>
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={BookMarked}
          label="Repositories"
          value={data.public_repos}
          href={`/users/${username}/repos`}
          delay={60}
        />
        <StatCard
          icon={Users}
          label="Followers"
          value={data.followers}
          href={`/users/${username}/followers`}
          delay={120}
        />
        <StatCard
          icon={UserCheck}
          label="Following"
          value={data.following}
          delay={180}
          href={`/users/${username}/following`}
        />
        <StatCard
          icon={FileCode}
          label="Public gists"
          value={data.public_gists}
          delay={240}
        />
      </section>
    </div>
  );
}
