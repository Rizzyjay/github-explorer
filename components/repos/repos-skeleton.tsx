export const ReposSkeleton = () => (
  <div aria-busy="true" aria-label="Loading repositories" className="space-y-4">
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="skeleton h-10 flex-1 rounded-lg!" />
      <div className="skeleton h-10 w-full rounded-lg! sm:w-44" />
    </div>
    <div className="flex gap-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="skeleton h-8 w-24 rounded-full!" />
      ))}
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton h-40 rounded-xl!" />
      ))}
    </div>
  </div>
);

export default ReposSkeleton;
