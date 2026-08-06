"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type WhenOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (label: string) => void;
};

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, count: number) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function buildMonthGrid(monthStart: Date) {
  const year = monthStart.getFullYear();
  const month = monthStart.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));
  return cells;
}

function isSameDay(a: Date | null, b: Date | null) {
  return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function formatRange(start: Date | null, end: Date | null) {
  if (!start) return "";
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  if (!end || isSameDay(start, end)) {
    return start.toLocaleDateString("en-US", { ...opts, year: "numeric" });
  }
  return `${start.toLocaleDateString("en-US", opts)} – ${end.toLocaleDateString("en-US", opts)}, ${end.getFullYear()}`;
}

export default function WhenOverlay({ isOpen, onClose, onUpdate }: WhenOverlayProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewMonth, setViewMonth] = useState(startOfMonth(today));
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);

  if (!isOpen) return null;

  function handleDayClick(day: Date) {
    if (day < today) return;
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
    } else if (day < rangeStart) {
      setRangeStart(day);
      setRangeEnd(null);
    } else {
      setRangeEnd(day);
    }
  }

  function renderMonth(monthStart: Date) {
    const cells = buildMonthGrid(monthStart);
    return (
      <div className="flex-1">
        <p className="mb-4 text-center text-lg font-bold">
          {monthStart.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <div className="grid grid-cols-7 gap-y-2 text-center">
          {WEEKDAYS.map((day, i) => (
            <span key={i} className="text-xs font-semibold text-gray-400">
              {day}
            </span>
          ))}
          {cells.map((day, i) => {
            if (!day) return <span key={i} />;
            const isPast = day < today;
            const isStart = isSameDay(day, rangeStart);
            const isEnd = isSameDay(day, rangeEnd);
            const inRange = !!(rangeStart && rangeEnd && day > rangeStart && day < rangeEnd);

            return (
              <button
                key={i}
                onClick={() => handleDayClick(day)}
                disabled={isPast}
                className={`mx-auto flex size-9 items-center justify-center rounded-full text-sm ${isPast
                    ? "text-gray-300"
                    : isStart || isEnd
                      ? "bg-black font-semibold text-white"
                      : inRange
                        ? "bg-gray-100"
                        : "hover:bg-gray-100"
                  }`}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-3xl rounded-2xl bg-white p-8 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-gray-100">
            <X className="size-5" />
          </button>
          <h2 className="text-2xl font-bold">When</h2>
          <div className="size-7" />
        </div>

        <div className="mt-6 flex items-center justify-between border-b border-gray-100 pb-6">
          <button
            onClick={() => setViewMonth((m) => addMonths(m, -1))}
            disabled={addMonths(viewMonth, -1) < startOfMonth(today)}
            aria-label="Previous month"
            className="rounded-full p-1 text-gray-400 enabled:hover:bg-gray-100 enabled:hover:text-black disabled:opacity-30"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex flex-1 gap-8 px-4">
            {renderMonth(viewMonth)}
            {renderMonth(addMonths(viewMonth, 1))}
          </div>
          <button
            onClick={() => setViewMonth((m) => addMonths(m, 1))}
            aria-label="Next month"
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-black"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onUpdate(formatRange(rangeStart, rangeEnd))}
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
