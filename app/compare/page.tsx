"use client";

import CompareSlot from "./compare";
import CompareTable from "./compare-table";

const Compare = () => {
  // ---- your logic goes here ----

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="animate-fade-up">
        <h1 className="text-3xl font-semibold tracking-tight">
          Compare <span className="gradient-text">developers</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Add two GitHub users to see how they stack up.
        </p>
      </header>

      <div className="relative mt-8 grid gap-4 md:grid-cols-2">
        <CompareSlot
          label="First developer"
          accent="a"
          user={/* userA */}
          isLoading={/* boolean */}
          error={/* string | null */}
          onSubmit={/* handler */}
          inputProps={/* { value, onChange } */}
          onClear={/* resets side A */}
        />

        {/* "VS" badge, desktop only */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-muted-foreground md:flex"
        >
          VS
        </span>

        <CompareSlot
          label="Second developer"
          accent="b"
          user={/* userB */}
          isLoading={/* boolean */}
          error={/* string | null */}
          onSubmit={/* handler */}
          inputProps={/* { value, onChange } */}
          onClear={/* resets side B */}
        />
      </div>

      {/* Show the table only when both users have loaded */}
      <CompareTable rows={/* CompareRow[] */} />
    </div>
  );
};

export default Compare;
