import { Suspense } from "react";
import TopRepos from "./TopRepos";

export const metadata = {
  title: "Top Repositories",
  description: "Most-starred GitHub repositories by category.",
};

export default function TopReposPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
        Top Repositories
      </h1>
      <p className="mt-2 mb-6 text-gray-600 dark:text-[#8b949e]">
        Most-starred repos by category.
      </p>

      {/* useSearchParams in TopRepos requires a Suspense boundary */}
      <Suspense fallback={null}>
        <TopRepos />
      </Suspense>
    </main>
  );
}
