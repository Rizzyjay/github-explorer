export const FollowersSkeleton = () => (
  <div
    className="mx-auto w-full max-w-5xl px-4 py-8"
    aria-busy="true"
    aria-label="Loading followers"
  >
    <div className="skeleton h-4 w-28" />
    <div className="skeleton mt-4 h-9 w-64" />
    <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="skeleton h-18.5 rounded-xl!" />
      ))}
    </div>
  </div>
);

export default FollowersSkeleton;
