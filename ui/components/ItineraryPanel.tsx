"use client";

import { useTripContext } from "../context/TripContext";
import StopCard from "./StopCard";
import { exportItineraryToPdf } from "../../lib/pdf/exportItinerary";

export default function ItineraryPanel() {
  const { itinerary } = useTripContext();

  return (
    <div className="flex h-full flex-col overflow-y-auto p-4">
      {itinerary.length === 0 ? (
        <p className="text-sm text-gray-400 font-semibold">
          No stops yet — ask the trip planner for recommendations in the Chat tab, and add the ones you like from there.
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            {itinerary.map((stop, i) => (
              <StopCard key={stop.id} stop={stop} isFirst={i === 0} isLast={i === itinerary.length - 1} />
            ))}
          </div>
          <button
            onClick={() => exportItineraryToPdf(itinerary)}
            className="mt-4 self-start rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Export as PDF
          </button>
        </>
      )}
    </div>
  );
}
