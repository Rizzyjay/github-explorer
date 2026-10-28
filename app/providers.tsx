"use client";
import { QueryProvider } from "./QueryContext";
import { useState } from "react";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Provider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryProvider>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
