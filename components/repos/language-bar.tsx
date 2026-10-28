import { languageColor } from "./language-colors";

type LanguageBarProps = {
  /** Pass this sorted by count, highest first */
  data: { name: string; count: number }[];
};

export const LanguageBar = ({ data }: LanguageBarProps) => {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  if (!total) return null;

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-sm font-medium">Languages by repository</h2>

      <div
        role="img"
        aria-label="Language breakdown"
        className="mt-3 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted"
      >
        {data.map((d) => (
          <span
            key={d.name}
            title={`${d.name}: ${d.count}`}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{
              width: `${(d.count / total) * 100}%`,
              backgroundColor: languageColor(d.name),
            }}
          />
        ))}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {data.slice(0, 6).map((d) => (
          <li key={d.name} className="flex items-center gap-2">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: languageColor(d.name) }}
            />
            <span>{d.name}</span>
            <span className="text-muted-foreground">
              {Math.round((d.count / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default LanguageBar;
