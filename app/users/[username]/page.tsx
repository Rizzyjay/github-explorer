import { Suspense } from "react";
import UserProfile from "./UserProfile";
import ProfileSkeleton from "@/components/profile-skeleton";

type PageProps = {
  params: Promise<{ username: string }>;
};

async function ProfileContent({ params }: PageProps) {
  const { username } = await params;

  return <UserProfile username={username} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileContent params={params} />
    </Suspense>
  );
}
