import { Trophy } from "lucide-react";

export type CompareRow = {
  label: string;
  a: string | number;
  b: string | number;
  /** "a" or "b" highlights that side; null or omitted highlights neither (ties, join date) */
  winner?: "a" | "b" | null;
};

const show = (v: string | number) =>
  typeof v === "number" ? v.toLocaleString("en-US") : v;

const Cell = ({
  value,
  won,
  className = "",
}: {
  value: string | number;
  won: boolean;
  className?: string;
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold sm:text-base ${
      won ? "bg-success/10 text-success" : ""
    } ${className}`}
  >
    {won && <Trophy className="size-3.5" aria-hidden />}
    {show(value)}
    {won && <span className="sr-only">(leads)</span>}
  </span>
);

export const CompareTable = ({ rows }: { rows: CompareRow[] }) => (
  <section
    aria-label="Comparison"
    className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
  >
    <ul className="divide-y divide-border">
      {rows.map((r, i) => (
        <li
          key={r.label}
          className="grid animate-fade-up grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3.5 sm:px-6"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <Cell
            value={r.a}
            won={r.winner === "a"}
            className="justify-self-start"
          />
          <span className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {r.label}
          </span>
          <Cell
            value={r.b}
            won={r.winner === "b"}
            className="justify-self-end"
          />
        </li>
      ))}
    </ul>
  </section>
);

export default CompareTable;
