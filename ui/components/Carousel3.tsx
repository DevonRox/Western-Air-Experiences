"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

type HeroSlide = {
  id: string;
  image: string;
  imageAlt: string;
  heading: string;
  description: string;
  href: string;
};

type Carousel3Props = {
  slides: HeroSlide[];
};

const FADE_DURATION = 200; // ms — keep in sync with the duration-200 class below

export default function Carousel3({ slides }: Carousel3Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [visible, setVisible] = useState(true);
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

  const slide = slides[displayIndex];

  return (
    <div className="relative">
      <button
        onClick={() => goTo(activeIndex - 1)}
        aria-label="Previous slide"
        className="absolute left-0 top-1/2 z-10 flex size-10 -translate-x-full -translate-y-1/2 items-center justify-center text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="size-6" />
      </button>
      <button
        onClick={() => goTo(activeIndex + 1)}
        aria-label="Next slide"
        className="absolute right-0 top-1/2 z-10 flex size-10 translate-x-full -translate-y-1/2 items-center justify-center text-gray-500 hover:text-gray-700"
      >
        <ArrowRight className="size-6" />
      </button>

      <div className={`transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}>
        <div className="relative aspect-video w-full overflow-hidden rounded-md">
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            className="object-cover"
            sizes="100vw"
          />

          <div className="absolute bottom-0 left-0 max-w-md rounded-tr-[10vw] bg-white p-8">
            <h2 className="text-3xl font-bold leading-tight">
              {slide.heading}
            </h2>
            <p className="mt-4 text-[#8E8E93] font-semibold">{slide.description}</p>
            <Link
              href={slide.href}
              className="mt-4 inline-flex items-center gap-0.5 font-semibold text-[#DA0C0C]"
            >
              View Story
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
