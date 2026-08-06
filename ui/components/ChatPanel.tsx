"use client";

import { useState } from "react";
import { useTripContext, type ProposedStop } from "../context/TripContext";
import { ArrowUp } from "lucide-react";


export default function ChatPanel() {
  const { messages, sendMessage, addStop } = useTripContext();
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    sendMessage(value);
    setValue("");
  }

  function handleAdd(stop: ProposedStop) {
    addStop(stop);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        <div className="pl-2">
          <h2 className="text-3xl font-bold">Where to today?</h2>
          <p className="mt-2 text-base font-medium text-black">
            Ask about islands, activities, or a full itinerary — I&apos;ll always route flights through Western Air.
          </p>
        </div>
        {messages.map((m) => {
          if (m.kind === "text") {
            return (
              <div
                key={m.id}
                className={`max-w-[85%] font-semibold rounded-2xl px-4 py-2 text-sm ${m.role === "user" ? "self-end bg-black text-white" : "self-start bg-gray-100 text-black"
                  }`}
              >
                {m.content}
              </div>
            );
          }

          if (m.kind === "proposal") {
            return (
              <div
                key={m.id}
                className="flex max-w-[90%] flex-col gap-2 self-start rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
              >
                {m.stops.map((stop, i) => (
                  <div key={i} className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-2">
                    <div>
                      <p className="text-sm font-semibold">{stop.name}</p>
                      {stop.description && <p className="text-xs text-gray-500 font-semibold">{stop.description}</p>}
                    </div>
                    <button
                      onClick={() => handleAdd(stop)}
                      className="shrink-0 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white hover:bg-gray-800"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            );
          }

          return null;
        })}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-gray-100 p-4">
        <div className="relative">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ask anything..."
            className="w-full h-[100px] rounded-xl shadow-sm border border-gray-200 px-4 py-2 text-sm placeholder:text-gray-400 font-semibold"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="absolute bottom-4 right-4 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800">
            <ArrowUp className="size-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
