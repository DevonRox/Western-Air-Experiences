"use client";

import { createContext, useCallback, useContext, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { destinations } from '../../lib/data/destinations';


export type ProposedStop = {
  name: string;
  description?: string;
};

export type ChatMessage =
  | { kind: "text"; id: string; role: "user" | "assistant"; content: string }
  | { kind: "proposal"; id: string; stops: ProposedStop[] };

export type Stop = {
  id: string;
  name: string;
  description?: string;
  lat?: number;
  lng?: number;
};

export type Filters = {
  destination: string;
  when: string;
  travellers: number;
  budget: "" | "budget" | "mid" | "luxury";
};

const DEFAULT_FILTERS: Filters = { destination: "", when: "", travellers: 1, budget: "" };

type TripContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  messages: ChatMessage[];
  sendMessage: (text: string) => void;
  pathname: string;
  itinerary: Stop[];
  addStop: (stop: Omit<Stop, "id">) => void;
  removeStop: (id: string) => void;
  moveStop: (id: string, direction: "up" | "down") => void;
  filters: Filters;
  updateFilters: (patch: Partial<Filters>) => void;
};

const TripContext = createContext<TripContextValue | null>(null);

const CHAT_STORAGE_KEY = "wae.chat";
const ITINERARY_STORAGE_KEY = "wae.itinerary";

const EMPTY_MESSAGES: ChatMessage[] = [];
const EMPTY_ITINERARY: Stop[] = [];

// Mirrors localStorage into React state via useSyncExternalStore rather than
// useState + useEffect — avoids the "setState inside an effect" anti-pattern
// (same class of issue the Carousel's ResizeObserver fix addressed) and gets
// hydration-mismatch protection for free via getServerSnapshot.
const storeListeners = new Map<string, Set<() => void>>();

function subscribe(key: string) {
  return (callback: () => void) => {
    let set = storeListeners.get(key);
    if (!set) {
      set = new Set();
      storeListeners.set(key, set);
    }
    set.add(callback);
    return () => set!.delete(callback);
  };
}

function notify(key: string) {
  storeListeners.get(key)?.forEach((cb) => cb());
}

function readStorage<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : fallback;
}

function useStoredState<T>(key: string, fallback: T) {
  const getSnapshot = useCallback(() => localStorage.getItem(key) ?? JSON.stringify(fallback), [key, fallback]);
  const getServerSnapshot = useCallback(() => JSON.stringify(fallback), [fallback]);
  const raw = useSyncExternalStore(subscribe(key), getSnapshot, getServerSnapshot);
  const value = JSON.parse(raw) as T;

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const current = readStorage(key, fallback);
      const next = typeof updater === "function" ? (updater as (prev: T) => T)(current) : updater;
      localStorage.setItem(key, JSON.stringify(next));
      notify(key);
    },
    [key, fallback]
  );

  return [value, setValue] as const;
}

function toApiMessages(chatMessages: ChatMessage[]) {
  return chatMessages.map((m) =>
    m.kind === "text"
      ? { role: m.role, content: m.content }
      : {
        role: "assistant" as const,
        content: `Proposed stops: ${m.stops.map((s) => s.name).join(", ")}`,
      }
  );
}

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useStoredState<ChatMessage[]>(CHAT_STORAGE_KEY, EMPTY_MESSAGES);
  const [itinerary, setItinerary] = useStoredState<Stop[]>(ITINERARY_STORAGE_KEY, EMPTY_ITINERARY);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const pathname = usePathname();

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const updateFilters = useCallback((patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const addStop = useCallback(
    (stop: Omit<Stop, "id">) => {
      const match = destinations.find((d) => d.name.toLowerCase() === stop.name.toLowerCase());
      setItinerary((prev) => [
        ...prev,
        { ...stop, id: crypto.randomUUID(), lat: match?.lat, lng: match?.lng },
      ]);
    },
    [setItinerary]
  );


  const removeStop = useCallback(
    (id: string) => {
      setItinerary((prev) => prev.filter((s) => s.id !== id));
    },
    [setItinerary]
  );

  const moveStop = useCallback(
    (id: string, direction: "up" | "down") => {
      setItinerary((prev) => {
        const index = prev.findIndex((s) => s.id === id);
        if (index === -1) return prev;
        const swapWith = direction === "up" ? index - 1 : index + 1;
        if (swapWith < 0 || swapWith >= prev.length) return prev;
        const next = [...prev];
        [next[index], next[swapWith]] = [next[swapWith], next[index]];
        return next;
      });
    },
    [setItinerary]
  );

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return;

      const userMessage: ChatMessage = { kind: "text", id: crypto.randomUUID(), role: "user", content: text };
      const historyForRequest = toApiMessages([...messages, userMessage]);
      setMessages((prev) => [...prev, userMessage]);
      setIsOpen(true);

      const assistantId = crypto.randomUUID();
      let assistantStarted = false;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historyForRequest, itinerary, pathname, filters }),
        });

        if (!res.body) return;

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line);

            if (event.type === "text") {
              if (!assistantStarted) {
                assistantStarted = true;
                setMessages((prev) => [
                  ...prev,
                  { kind: "text", id: assistantId, role: "assistant", content: event.text },
                ]);
              } else {
                setMessages((prev) =>
                  prev.map((m) => (m.kind === "text" && m.id === assistantId ? { ...m, content: m.content + event.text } : m))
                );
              }
            } else if (event.type === "proposal") {
              setMessages((prev) => [...prev, { kind: "proposal", id: crypto.randomUUID(), stops: event.stops }]);
            }
          }
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            kind: "text",
            id: crypto.randomUUID(),
            role: "assistant",
            content: "Something went wrong reaching the trip planner. Please try again.",
          },
        ]);
      }
    },
    [messages, itinerary, pathname, filters, setMessages]
  );

  return (
    <TripContext.Provider
      value={{
        isOpen,
        open,
        close,
        messages,
        sendMessage,
        pathname,
        itinerary,
        addStop,
        removeStop,
        moveStop,
        filters,
        updateFilters,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTripContext() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTripContext must be used within TripProvider");
  return ctx;
}
