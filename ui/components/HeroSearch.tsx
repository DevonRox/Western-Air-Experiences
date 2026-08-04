"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useTripContext } from "../context/TripContext";

export default function HeroSearch() {
  const [value, setValue] = useState("");
  const { sendMessage } = useTripContext();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    sendMessage(value);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="hidden sm:block relative w-full lg:max-w-xl md:max-w-lg max-w-xs">
      <label htmlFor="hero-search" className="sr-only">Search</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
      <input
        id="hero-search"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Tell us what you're looking for..."
        className="flex bg-white/25 font-inherit shadow-sm/15 border-none w-full rounded-2xl py-3 pl-11 pr-6 xl:py-4 placeholder:text-gray-400 text-[13px] font-semibold"
      />
    </form>
  );
}
