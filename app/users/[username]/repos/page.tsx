import { Suspense } from "react";
import Repository from "./repository";
import ReposSkeleton from "@/components/repos/repos-skeleton";

type Props = {
  params: Promise<{ username: string }>;
};

export default function ReposPage({ params }: Props) {
  return (
    <Suspense fallback={<ReposSkeleton />}>
      <ReposContent params={params} />
    </Suspense>
  );
}

async function ReposContent({ params }: Props) {
  const { username } = await params;
  return <Repository username={username} />;
}
