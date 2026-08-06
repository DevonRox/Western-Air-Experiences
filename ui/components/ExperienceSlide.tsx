import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type ExperienceSlideProps = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  heading: string;
  description: string;
  href: string;
};

export function ExperienceSlide({
  image,
  imageAlt,
  eyebrow,
  heading,
  description,
  href,
}: ExperienceSlideProps) {
  return (
    <div className="grid gap-16 md:grid-cols-2 md:items-center">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-gray-400">{eyebrow}</p>
        <h2 className="text-3xl font-bold md:text-4xl">{heading}</h2>
        <p className="font-semibold text-[#8E8E93]">{description}</p>
        <Link href={href} className="mt-2 inline-flex items-center gap-0.5 font-semibold text-[#DA0C0C]">
          Start Planning
          <ChevronRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export function ExperiencesSlideReverse({
  image,
  imageAlt,
  eyebrow,
  heading,
  description,
  href,
}: ExperienceSlideProps) {
  return (
    <div className="grid gap-16 md:grid-cols-2 md:items-center">
      <div className="order-2 flex flex-col gap-3 md:order-0">
        <p className="text-sm font-semibold text-gray-400">{eyebrow}</p>
        <h2 className="text-3xl font-bold md:text-4xl">{heading}</h2>
        <p className="font-semibold text-[#8E8E93]">{description}</p>
        <Link href={href} className="mt-2 inline-flex items-center gap-0.5 font-semibold text-[#DA0C0C]">
          Start Planning
          <ChevronRight className="size-4" />
        </Link>
      </div>

      <div className="order-1 relative aspect-[4/3] overflow-hidden rounded-2xl md:order-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </div>
  )
}