import { GithubIcon } from "./github-icon";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          Built with <span className="text-foreground">Next.js</span>,{" "}
          <span className="text-foreground">TanStack Query</span> &{" "}
          <span className="text-foreground">Tailwind</span>.
        </p>
        <a
          href="https://github.com/Rizzyjay/github-explorer"
          className="inline-flex items-center gap-2 rounded-md px-2 py-1 transition-colors hover:text-foreground"
        >
          <GithubIcon className="size-4" />
          View source
        </a>
      </div>
    </footer>
  );
};

export default Footer;
