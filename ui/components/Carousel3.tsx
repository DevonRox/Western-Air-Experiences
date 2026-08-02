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
        className="absolute left-0 top-1/2 z-10 hidden size-10 -translate-x-full -translate-y-1/2 items-center justify-center text-gray-500 hover:text-gray-700 xl:flex"
      >
        <ArrowLeft className="size-6" />
      </button>
      <button
        onClick={() => goTo(activeIndex + 1)}
        aria-label="Next slide"
        className="absolute right-0 top-1/2 z-10 hidden size-10 translate-x-full -translate-y-1/2 items-center justify-center text-gray-500 hover:text-gray-700 xl:flex"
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
        </div>

        <div className="mt-6 xl:absolute xl:inset-x-0 xl:bottom-0 xl:left-0 xl:mt-0 xl:max-w-md xl:rounded-tr-[10vw] xl:bg-white xl:p-8">
          <h2 className="text-2xl font-bold leading-tight xl:text-3xl">
            {slide.heading}
          </h2>
          <p className="mt-3 text-[#8E8E93] font-semibold xl:mt-4">{slide.description}</p>
          <Link
            href={slide.href}
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#DA0C0C] px-6 py-2 font-semibold text-[#DA0C0C] xl:gap-0.5 xl:border-0 xl:px-0 xl:py-0"
          >
            View Story
            <ChevronRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2 xl:hidden">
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
