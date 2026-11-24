import Compare from "./compare";

const page = () => {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Compare developers
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter two GitHub usernames to see their stats side by side.
        </p>
      </header>
      <Compare />
    </div>
  );
};

export default page;
