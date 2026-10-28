import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type UserCardProps = {
  login: string;
  avatarUrl: string;
  href: string;
  type?: string;
  delay?: number;
};

export const UserCard = ({
  login,
  avatarUrl,
  href,
  type,
  delay = 0,
}: UserCardProps) => (
  <Link
    href={href}
    className="group flex animate-fade-up items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/40"
    style={{ animationDelay: `${delay}ms` }}
  >
    <span className="gradient-ring shrink-0 rounded-full p-0.5 opacity-70 transition-opacity group-hover:opacity-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarUrl}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        className="size-12 rounded-full border-2 border-card bg-card object-cover"
      />
    </span>

    <div className="min-w-0 flex-1">
      <p className="truncate font-medium">{login}</p>
      <p className="text-xs text-muted-foreground">
        {type && type !== "User" ? type : "View profile"}
      </p>
    </div>

    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
  </Link>
);

export default UserCard;
