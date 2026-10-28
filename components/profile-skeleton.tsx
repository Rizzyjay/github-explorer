export const ProfileSkeleton = () => (
  <div
    className="mx-auto w-full max-w-4xl px-4 py-8"
    aria-busy="true"
    aria-label="Loading profile"
  >
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="skeleton h-28 rounded-none!" />
      <div className="px-6 pb-6">
        <div className="skeleton -mt-14 size-28 rounded-full! border-4 border-card" />
        <div className="skeleton mt-4 h-7 w-48" />
        <div className="skeleton mt-2 h-4 w-32" />
        <div className="skeleton mt-5 h-4 w-full max-w-md" />
        <div className="skeleton mt-2 h-4 w-2/3 max-w-sm" />
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="skeleton h-32 rounded-xl!" />
      ))}
    </div>
  </div>
);

export default ProfileSkeleton;
