export const RepoDetailSkeleton = () => (
  <div
    className="mx-auto w-full max-w-5xl px-4 py-8"
    aria-busy="true"
    aria-label="Loading repository"
  >
    <div className="skeleton h-4 w-32" />
    <div className="skeleton mt-6 h-9 w-80 max-w-full" />
    <div className="skeleton mt-4 h-4 w-full max-w-xl" />
    <div className="skeleton mt-2 h-4 w-2/3 max-w-md" />
    <div className="mt-6 flex gap-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="skeleton h-6 w-20 rounded-full!" />
      ))}
    </div>
    <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="skeleton h-28 rounded-xl!" />
      ))}
    </div>
    <div className="skeleton mt-4 h-64 rounded-xl!" />
  </div>
);

export default RepoDetailSkeleton;
