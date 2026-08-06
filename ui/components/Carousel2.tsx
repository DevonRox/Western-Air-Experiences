"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Carousel2Props = {
  children: React.ReactNode;
  reverse?: boolean;
};

const SWIPE_THRESHOLD = 50;
const FADE_DURATION = 200; // ms — keep in sync with the duration-200 class below

export default function Carousel2({ children, reverse = false }: Carousel2Props) {
  const slides = Children.toArray(children);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const dragStartX = useRef<number | null>(null);
  const fadeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (fadeTimeout.current) clearTimeout(fadeTimeout.current);
    };
  }, []);

  function goTo(index: number) {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex) return;

    setActiveIndex(nextIndex);
    setVisible(false);

    if (fadeTimeout.current) clearTimeout(fadeTimeout.current);
    fadeTimeout.current = setTimeout(() => {
      setDisplayIndex(nextIndex);
      setVisible(true);
    }, FADE_DURATION);
  }

  function handleTouchStart(e: React.TouchEvent) {
    dragStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (dragStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - dragStartX.current;
    if (deltaX > SWIPE_THRESHOLD) {
      goTo(activeIndex - 1);
    } else if (deltaX < -SWIPE_THRESHOLD) {
      goTo(activeIndex + 1);
    }
    dragStartX.current = null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative touch-pan-y"
      >
        <div className={`transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}>
          {slides[displayIndex]}
        </div>

        <div
          className={`absolute left-1/2 top-1/2 z-10 hidden size-20 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md lg:flex ${reverse ? "" : "-translate-x-full"
            }`}
        >
          <div className="flex size-14 items-center justify-center gap-1 rounded-full border-2 border-gray-500">
            <button
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="flex size-7 items-center justify-center rounded-full text-gray-500 transition-colors hover:text-[#DA0C0C]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="flex size-7 items-center justify-center rounded-full text-gray-500 transition-colors hover:text-[#DA0C0C]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all ${index === activeIndex ? "w-6 bg-[#DA0C0C]" : "w-2 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}
