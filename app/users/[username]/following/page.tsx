import { Suspense } from "react";
import Followingpage from "./following";
import FollowersSkeleton from "@/components/followers-skeleton";

type Props = {
  params: Promise<{ username: string }>;
};

export default function FollowingsPage({ params }: Props) {
  return (
    <Suspense fallback={<FollowersSkeleton />}>
      <FollowersContent params={params} />
    </Suspense>
  );
}

async function FollowersContent({ params }: Props) {
  const { username } = await params;

  return <Followingpage username={username} />;
}
