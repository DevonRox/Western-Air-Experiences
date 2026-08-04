"use client";

import { useState } from "react";
import { useTripContext } from "../context/TripContext";
import { destinations } from "../../lib/data/destinations";
import WhenOverlay from "./WhenOverlay";
import WhoOverlay from "./WhoOverlay";

export default function FilterBar() {
  const { filters, updateFilters } = useTripContext();
  const [whenOpen, setWhenOpen] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);
  const [whenLabel, setWhenLabel] = useState<string | null>(null);
  const [whoLabel, setWhoLabel] = useState<string | null>(null);

  return (
    <>
      <div className="flex shrink-0 items-center divide-x divide-gray-200 overflow-hidden rounded-full border border-gray-200">
        <select
          value={filters.destination}
          onChange={(e) => updateFilters({ destination: e.target.value })}
          className="appearance-none bg-transparent px-3 py-1.5 text-xs font-semibold text-black focus:outline-none"
        >
          <option value="">Any destination</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => setWhenOpen(true)}
          className="px-3 py-1.5 text-xs font-semibold text-gray-500"
        >
          {whenLabel ?? "When"}
        </button>

        <button
          onClick={() => setWhoOpen(true)}
          className="px-3 py-1.5 text-xs font-semibold text-gray-500"
        >
          {whoLabel ?? "Who"}
        </button>

        <select
          value={filters.budget}
          onChange={(e) => updateFilters({ budget: e.target.value as typeof filters.budget })}
          className="appearance-none bg-transparent px-3 py-1.5 text-xs font-semibold text-gray-500 focus:outline-none"
        >
          <option value="">Budget</option>
          <option value="budget">Budget</option>
          <option value="mid">Mid-range</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>

      <WhenOverlay
        isOpen={whenOpen}
        onClose={() => setWhenOpen(false)}
        onUpdate={(label) => {
          updateFilters({ when: label });
          setWhenLabel(label || null);
          setWhenOpen(false);
        }}
      />

      <WhoOverlay
        isOpen={whoOpen}
        onClose={() => setWhoOpen(false)}
        onUpdate={(total) => {
          updateFilters({ travellers: total });
          setWhoLabel(`${total} traveler${total !== 1 ? "s" : ""}`);
          setWhoOpen(false);
        }}
      />
    </>
  );
}
