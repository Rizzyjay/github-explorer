"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import ThemeToggle from "@/components/theme-toggle";

// TODO: replace the hrefs with your real routes
const links = [
  { label: "Home", href: "/" },
  { label: "Top Repos", href: "/top-repos" },
  { label: "Compare", href: "/compare" },
  { label: "Favorites", href: "/favorites" },
];

const baseLink = "rounded-md px-3 py-2 text-sm font-medium transition-colors";
const inactive =
  "text-muted-foreground hover:bg-accent/60 hover:text-foreground";
const active = "bg-accent text-foreground";

// Reads the pathname, so it must live inside <Suspense>
const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  return (
    <>
      {links.map((l) => {
        const isActive =
          l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            className={`${baseLink} ${isActive ? active : inactive}`}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
};

// Same links with no active state, shown until the pathname is available
const NavLinksFallback = () => (
  <>
    {links.map((l) => (
      <Link key={l.href} href={l.href} className={`${baseLink} ${inactive}`}>
        {l.label}
      </Link>
    ))}
  </>
);

type NavbarProps = {
  /** Optional compact search input, shown in the center on desktop */
  children?: React.ReactNode;
  onToggleTheme?: () => void;
};

export const Navbar = ({ children, onToggleTheme }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="gradient-ring flex size-8 items-center justify-center rounded-lg p-px">
            <span className="flex size-full items-center justify-center rounded-[7px] bg-background">
              <GithubIcon className="size-4 text-foreground" />
            </span>
          </span>
          <span className="text-sm font-semibold tracking-tight">
            GitHub <span className="gradient-text">Explorer</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="ml-4 hidden items-center gap-1 md:flex">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        {/* Search slot */}
        <div className="ml-auto hidden w-full max-w-xs md:block">
          {children}
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="animate-fade-in border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {children && <div className="pb-2">{children}</div>}
            <Suspense fallback={<NavLinksFallback />}>
              <NavLinks onNavigate={() => setOpen(false)} />
            </Suspense>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
