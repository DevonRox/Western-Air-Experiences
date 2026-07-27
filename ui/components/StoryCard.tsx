import Image from 'next/image';
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type StoryCardProps = {
  image: string;
  imageAlt: string;
  name: string;
  description: string
  href: string
};

export default function StoryCard({
  image,
  imageAlt,
  name,
  description,
  href
}: StoryCardProps) {
  return (
    <div className="w-[320px] shrink-0 snap-start">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="320px"
        />
        <div className="absolute bottom-0 left-0 flex items-center gap-2 p-5 text-white">
          <span className="text-lg font-semibold">{name}</span>
        </div>
      </div>

      <p className="mt-4 text-[15px] text-black font-semibold">{description}</p>

      <Link
        href={href}
        className="mt-2 inline-flex items-center gap-1 font-semibold text-[#DA0C0C]"
      >
        Explore {name}
        <ChevronRight className="size-4" />
      </Link>
    </div>


  )
}