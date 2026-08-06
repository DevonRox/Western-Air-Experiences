"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, X } from "lucide-react";

type WhoOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (total: number) => void;
};

type Counts = { adults: number; children: number; infants: number; pets: number };

const DEFAULT_COUNTS: Counts = { adults: 1, children: 0, infants: 0, pets: 0 };

const ROWS: { key: keyof Counts; label: string; description: string; min: number }[] = [
  { key: "adults", label: "Adults", description: "Ages 13 or above", min: 1 },
  { key: "children", label: "Children", description: "Ages 2–12", min: 0 },
  { key: "infants", label: "Infants", description: "Under 2", min: 0 },
  { key: "pets", label: "Pets", description: "Bringing a service animal?", min: 0 },
];

export default function WhoOverlay({ isOpen, onClose, onUpdate }: WhoOverlayProps) {
  const [counts, setCounts] = useState<Counts>(DEFAULT_COUNTS);

  if (!isOpen) return null;

  function adjust(key: keyof Counts, delta: number, min: number) {
    setCounts((prev) => ({ ...prev, [key]: Math.max(min, prev[key] + delta) }));
  }

  const travelerTotal = counts.adults + counts.children + counts.infants;

  return createPortal(
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-gray-100">
          <X className="size-5" />
        </button>

        <div className="mt-2 text-center">
          <h2 className="text-2xl font-bold">Who</h2>
          <p className="mt-1 text-sm text-gray-400">
            {travelerTotal} traveler{travelerTotal !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="mt-6 divide-y divide-gray-100 border-t border-gray-100">
          {ROWS.map(({ key, label, description, min }) => (
            <div key={key} className="flex items-center justify-between py-5">
              <div>
                <p className="font-semibold">{label}</p>
                <p className="text-sm text-gray-400">{description}</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => adjust(key, -1, min)}
                  disabled={counts[key] <= min}
                  aria-label={`Decrease ${label}`}
                  className="flex size-8 items-center justify-center rounded-full border border-gray-300 text-gray-500 enabled:hover:bg-gray-100 enabled:hover:text-black disabled:opacity-30"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-4 text-center font-semibold">{counts[key]}</span>
                <button
                  onClick={() => adjust(key, 1, min)}
                  aria-label={`Increase ${label}`}
                  className="flex size-8 items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-black"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onUpdate(travelerTotal)}
            className="rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Update
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
