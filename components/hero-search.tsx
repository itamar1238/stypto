"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Bitcoin, Ethereum, Solana..."
        className="w-full h-14 pl-5 pr-28 text-base bg-background border-2 border-border hover:border-primary/30 rounded-2xl text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-0 focus:border-primary transition-all duration-200"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-5 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-accent/90 active:scale-95 transition-all duration-200"
      >
        →
      </button>
    </form>
  );
}
