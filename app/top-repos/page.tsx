import { Suspense } from "react";
import TopRepos from "./TopRepos";

export const metadata = {
  title: "Top Repositories",
  description: "Most-starred GitHub repositories by category.",
};

export default function TopReposPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <h1 className="w-fit bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl lg:text-4xl">
        Top Repositories
      </h1>
      <p className="mt-2 mb-6 text-sm text-gray-600 sm:text-base dark:text-[#8b949e]">
        Most-starred repos by category.
      </p>

      <Suspense fallback={null}>
        <TopRepos />
      </Suspense>
    </main>
  );
}
