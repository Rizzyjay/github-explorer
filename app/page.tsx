import Link from "next/link";
import { Users, GitFork, BarChart3 } from "lucide-react";
import SearchForm from "@/components/search-form";

// TODO: pick users you like; hrefs below assume /user/[username], change to your route
const examples = ["torvalds", "gaearon", "sindresorhus", "tj"];

const features = [
  {
    icon: Users,
    title: "Follower graph",
    text: "Jump from a profile to its followers, then to theirs, as deep as you like.",
  },
  {
    icon: GitFork,
    title: "Repositories",
    text: "Filter and sort by stars, forks, language, or last update.",
  },
  {
    icon: BarChart3,
    title: "Language insights",
    text: "See at a glance which languages a developer actually writes.",
  },
];

const Page = async () => {
  return (
    <div className="relative flex w-full flex-1 flex-col items-center overflow-hidden">
      {/* Decorative background */}
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-130"
      />
      <div
        aria-hidden
        className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-130"
      />

      <section className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-7 px-4 pb-16 pt-16 text-center sm:pt-28">
        <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="size-1.5 rounded-full bg-success" />
          Powered by the GitHub API
        </span>

        <h1
          className="animate-fade-up text-4xl font-semibold tracking-tight sm:text-6xl"
          style={{ animationDelay: "60ms" }}
        >
          Explore any <span className="gradient-text">GitHub profile</span>
        </h1>

        <p
          className="max-w-xl animate-fade-up text-balance text-base text-muted-foreground sm:text-lg"
          style={{ animationDelay: "120ms" }}
        >
          Dive into developers, their repositories, and the people who follow
          them, all in one place.
        </p>

        <div
          className="w-full animate-fade-up"
          style={{ animationDelay: "180ms" }}
        >
          {/* TODO: pass your onSubmit / inputProps (value, onChange) */}
          <SearchForm />
        </div>

        <div
          className="flex animate-fade-up flex-wrap items-center justify-center gap-2 text-sm"
          style={{ animationDelay: "240ms" }}
        >
          <span className="text-muted-foreground">Try:</span>
          {examples.map((u) => (
            <Link
              key={u}
              href={`/users/${u}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 transition-colors hover:border-primary/60 hover:bg-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://github.com/${u}.png?size=48`}
                alt=""
                width={24}
                height={24}
                className="size-6 rounded-full"
              />
              {u}
            </Link>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto grid w-full max-w-5xl gap-4 px-4 pb-24 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }, i) => (
          <div
            key={title}
            className="group animate-fade-up rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50"
            style={{ animationDelay: `${300 + i * 60}ms` }}
          >
            <span className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4.5" />
            </span>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Page;
