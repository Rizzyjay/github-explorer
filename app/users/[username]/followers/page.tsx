import { Suspense } from "react";
import Followers from "./followers";
import FollowersSkeleton from "@/components/followers-skeleton";

type Props = {
  params: Promise<{ username: string }>;
};

export default function FollowersPage({ params }: Props) {
  return (
    <Suspense fallback={<FollowersSkeleton />}>
      <FollowersContent params={params} />
    </Suspense>
  );
}

async function FollowersContent({ params }: Props) {
  const { username } = await params;

  return <Followers username={username} />;
}
