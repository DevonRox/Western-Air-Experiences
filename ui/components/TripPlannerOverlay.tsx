"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { useTripContext } from "../context/TripContext";
import ChatPanel from "./ChatPanel";
import ItineraryPanel from "./ItineraryPanel";
import FilterBar from "./FilterBar";

const MapPanel = dynamic(() => import("./MapPanel"), { ssr: false });

export default function TripPlannerOverlay() {
  const { isOpen, close, itinerary } = useTripContext();
  const [activeTab, setActiveTab] = useState<"chat" | "trip">("chat");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
    >
      <div className="absolute inset-0 bg-black/40" onClick={close} />

      <div
        className={`absolute inset-y-0 right-0 flex h-full w-full flex-col bg-white transition-transform duration-300 lg:w-[65%] rounded-l-md lg:max-w-[1400px] ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 p-4">
          <div className="flex shrink-0 gap-1 rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setActiveTab("chat")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${activeTab === "chat" ? "bg-white shadow-sm" : "text-gray-500"
                }`}
            >
              Chat
            </button>
            <button
              onClick={() => setActiveTab("trip")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${activeTab === "trip" ? "bg-white shadow-sm" : "text-gray-500"
                }`}
            >
              My Trip{itinerary.length > 0 ? ` (${itinerary.length})` : ""}
            </button>
          </div>

          <FilterBar />

          <button
            onClick={close}
            aria-label="Close trip planner"
            className="flex shrink-0 items-center justify-center rounded-full bg-black p-1.5 text-white transition-transform duration-150 hover:scale-125 hover:bg-gray-800 active:scale-90"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="flex h-full w-full flex-col lg:w-1/2 lg:border-r lg:border-gray-100">
            {activeTab === "chat" ? <ChatPanel /> : <ItineraryPanel />}
          </div>
          <div className="hidden lg:block lg:w-1/2">
            <MapPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
