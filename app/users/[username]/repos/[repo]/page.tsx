import { Suspense } from "react";
import Repo from "./repo";
import RepoDetailSkeleton from "@/components/repos/repo-detail-skeleton";

type Props = {
  params: Promise<{ username: string; repo: string }>;
};

export default function RepoPage({ params }: Props) {
  return (
    <Suspense fallback={<RepoDetailSkeleton />}>
      <RepoContent params={params} />
    </Suspense>
  );
}

async function RepoContent({ params }: Props) {
  const { username, repo } = await params;
  console.log(await params);
  return <Repo username={username} repo={repo} />;
}
