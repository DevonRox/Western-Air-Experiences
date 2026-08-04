"use client";

import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useTripContext, type Stop } from "../context/TripContext";

type StopCardProps = {
  stop: Stop;
  isFirst: boolean;
  isLast: boolean;
};

export default function StopCard({ stop, isFirst, isLast }: StopCardProps) {
  const { removeStop, moveStop } = useTripContext();

  return (
    <div className="flex items-start gap-3 rounded-lg border border-gray-100 p-3">
      <div className="flex flex-col gap-1">
        <button
          onClick={() => moveStop(stop.id, "up")}
          disabled={isFirst}
          aria-label="Move up"
          className="rounded p-0.5 text-gray-400 enabled:hover:bg-gray-100 enabled:hover:text-black disabled:opacity-30"
        >
          <ChevronUp className="size-4" />
        </button>
        <button
          onClick={() => moveStop(stop.id, "down")}
          disabled={isLast}
          aria-label="Move down"
          className="rounded p-0.5 text-gray-400 enabled:hover:bg-gray-100 enabled:hover:text-black disabled:opacity-30"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>

      <div className="flex-1">
        <p className="font-semibold">{stop.name}</p>
        {stop.description && <p className="text-sm font-semibold text-gray-500">{stop.description}</p>}
      </div>

      <button
        onClick={() => removeStop(stop.id)}
        aria-label={`Remove ${stop.name}`}
        className="rounded-full p-1 text-gray-400 hover:bg-red-50 hover:text-[#DA0C0C]"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
