"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type CarouselProps = {
  children: React.ReactNode;
};

const CARD_GAP = 24; // must match the track's gap-6 class (6 * 4px = 24px)

export default function Carousel({ children }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  function updateArrowState() {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 0);
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }

  useEffect(() => {
    updateArrowState();
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.clientWidth ?? 0;
    track.scrollBy({ left: direction * (cardWidth + CARD_GAP), behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="absolute -top-16 right-0 flex gap-2">
        <button
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollPrev}
          className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-400 disabled:cursor-not-allowed disabled:opacity-60 enabled:bg-gray-100 enabled:text-[#DA0C0C]"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          onClick={() => scrollByCard(1)}
          disabled={!canScrollNext}
          className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-400 disabled:cursor-not-allowed disabled:opacity-60 enabled:bg-[#DA0C0C]/90 enabled:text-white"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>

      <div
        ref={trackRef}
        onScroll={updateArrowState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  );
}