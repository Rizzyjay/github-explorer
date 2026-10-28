// QueryContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type QueryCtx = {
  query: string;
  setQuery: (q: string) => void;
};

const QueryContext = createContext<QueryCtx | null>(null);

export function QueryProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState<string>("");
  return (
    <QueryContext.Provider value={{ query, setQuery }}>
      {children}
    </QueryContext.Provider>
  );
}

export function useQuer() {
  const ctx = useContext(QueryContext);
  if (!ctx) throw new Error("useQuery must be used inside QueryProvider");
  return ctx;
}
