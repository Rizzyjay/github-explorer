import React from "react";
import { User } from "@/src/types/types";
interface TableProps {
  userA: User | undefined;
  userB: User | undefined;
}

const CompareTable = ({ userA, userB }: TableProps) => {
  if (!userA || !userB) {
    return;
  }
  const comaparisonData = [
    { label: "followers", userA: userA.followers, userB: userB.followers },
    { label: "following", userA: userA.following, userB: userB.following },
    { label: "location", userA: userA.location, userB: userB.location },
    {
      label: "Public Repositories",
      userA: userA.public_repos,
      userB: userB.public_repos,
    },
    {
      label: "Public Gists",
      userA: userA.public_gists,
      userB: userB.public_gists,
    },
    {
      label: "Twitter Username",
      userA: userA.twitter_username,
      userB: userB.twitter_username,
    },
    { label: "Updated at", userA: userA.updated_at, userB: userB.updated_at },
    { label: "Hireable", userA: userA.hireable, userB: userB.hireable },
  ];

  return (
    <div className="animate-fade-up overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-120 text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-4 font-medium text-muted-foreground sm:px-6">
                Field
              </th>
              <th className="px-4 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <img
                    src={userA.avatar_url}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-full border border-border object-cover"
                  />
                  <span className="font-mono font-semibold">
                    <a href={`/users/${userA.login}`}>@{userA.login}</a>
                  </span>
                </div>
              </th>
              <th className="px-4 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <img
                    src={userB.avatar_url}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-full border border-border object-cover"
                  />
                  <span className="font-mono font-semibold">
                    <a href={`/users/${userB.login}`}>@{userB.login}</a>@
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {comaparisonData.map((c) => (
              <tr
                key={c.label}
                className="transition-colors hover:bg-accent/40"
              >
                <td className="px-4 py-3 capitalize text-muted-foreground sm:px-6">
                  {c.label}
                </td>
                <td className="px-4 py-3 tabular-nums sm:px-6">{c.userA}</td>
                <td className="px-4 py-3 tabular-nums sm:px-6">{c.userB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompareTable;
