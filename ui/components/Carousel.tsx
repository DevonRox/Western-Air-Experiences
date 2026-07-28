"use client";

import { useEffect, useRef, useState } from "react";

type CarouselProps = {
  children: React.ReactNode;
};

const CARD_GAP = 24; // must match the track's gap-6 class (6 * 4px = 24px)

export default function Carousel({ children }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [totalDots, setTotalDots] = useState(1);

  function getStep() {
    const firstCard = trackRef.current?.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.clientWidth ?? 0;
    return cardWidth + CARD_GAP;
  }

  // how many scroll increments it takes to go from the start to the furthest
  // possible scroll position, given the current viewport/card widths
  function getStepsToEnd() {
    const track = trackRef.current;
    if (!track) return 0;
    const step = getStep();
    const maxScroll = track.scrollWidth - track.clientWidth;
    return step > 0 ? Math.ceil(maxScroll / step) : 0;
  }

  function updateTotalDots() {
    setTotalDots(getStepsToEnd() + 1);
  }

  function updateActiveIndex() {
    const track = trackRef.current;
    if (!track) return;
    const step = getStep();
    const index = step > 0 ? Math.round(track.scrollLeft / step) : 0;
    setActiveIndex(Math.min(Math.max(index, 0), getStepsToEnd()));
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function sync() {
      updateTotalDots();
      updateActiveIndex();
    }

    const observer = new ResizeObserver(sync);
    observer.observe(track);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * getStep(), behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateActiveIndex}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none pr-6"
      >
        {children}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: totalDots }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all ${index === activeIndex ? "w-6 bg-[#DA0C0C]" : "w-2 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}