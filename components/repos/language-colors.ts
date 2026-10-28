const COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#7a5ccf",
  Python: "#3572a5",
  Go: "#00add8",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Java: "#b07219",
  Rust: "#dea584",
  PHP: "#8892bf",
  "C++": "#f34b7d",
  Shell: "#89e051",
};

export const languageColor = (name?: string | null) =>
  (name && COLORS[name]) || "var(--muted-foreground)";

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});
export const formatCount = (n: number) => compact.format(n);

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
export const timeAgo = (iso: string) => {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of steps) {
    if (Math.abs(diff) >= secs)
      return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
};
