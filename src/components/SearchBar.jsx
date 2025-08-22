import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-lg mx-auto z-20">
      <MagnifyingGlassIcon className="w-6 h-6 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
      <input
        type="text"
        className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface text-text placeholder:text-textSecondary border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        placeholder="Search the Universe…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search the Universe"
      />
    </div>
  );
}
