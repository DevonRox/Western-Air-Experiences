import Image from 'next/image';
import Link from 'next/link';
import { montserrat } from '../../ui/fonts';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function DestinationsPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <Image
          src="/desti-heroSection.jpg"
          width={5359}
          height={3570}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/12 flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold md:text-[54px] sm:text-[42px] text-[28px] drop-shadow-md/40 text-center leading-tight"><span className="font-[montserrat] font-bold sm:text-[28px] text-[20px]">SEE ALL OF OUR</span> <br /> Travel Destinations</h1>
        </div>
      </section>
      <section className="mt-15 xl:px-20 md:px-10 px-6 font-semibold">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/destinations" />}>
                Destinations
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>
      <section className="grid gap-4 gap-y-6 xl:px-20 md:px-10 px-6 justify-items-center grid-cols-2 xl:grid-cols-4 sm:grid-cols-3 mt-8 mb-10">
        <Link href="/destinations/bimini" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/bimini.jpg"
              alt=''
              width={2808}
              height={3638}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex items-center -translate-x-1/2 left-1/2 top-[5%] text-white font-bold text-[24px] font-[montserrat]">Bimini</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/nassau" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/nassau.jpg"
              alt=''
              width={2808}
              height={3638}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex items-center -translate-x-1/2 left-1/2 top-[5%] text-white font-bold text-[24px] font-[montserrat]">Nassau</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/exuma" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/exuma.jpg"
              alt=''
              width={2808}
              height={3638}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">The Exumas</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/grand-bahama" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/freeport3.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Grand Bahama</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/abaco" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/abaco-desti.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Abaco</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/andros" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/andros2.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Andros</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/eleuthera" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/eleuthera3.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Eleuthera</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/cat-island" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/catIsland.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Cat Island</figcaption>
          </figure>
        </Link>
        <Link href="/destinations/fort-lauderdale" className="block relative w-full lg:max-h-[450px] md:max-h-[375px] transition-transform duration-300 hover:scale-[1.02]">
          <figure className="relative size-full">
            <Image
              src="/destinations/fortLauderdale.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />

            <figcaption className="absolute flex inset-x-0 justify-center top-[5%] text-white font-bold text-[24px] font-[montserrat]">Fort Lauderdale</figcaption>
          </figure>
        </Link>
      </section>
    </main>
  )
}