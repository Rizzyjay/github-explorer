import React from "react";
import { AtSign } from "lucide-react";

interface SearchProps {
  userB: (va: string) => void;
}

const Searchuser2 = ({ userB }: SearchProps) => {
  return (
    <div className="relative">
      <AtSign className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        onChange={(e) => {
          userB(e.target.value);
        }}
        type="text"
        aria-label="Second developer's username"
        placeholder="Enter 2nd Developer's Username"
        className="h-11 w-full rounded-lg border border-border bg-secondary pl-9 pr-3 font-mono text-sm outline-none transition placeholder:font-sans placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
};

export default Searchuser2;
