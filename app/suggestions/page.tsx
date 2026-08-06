import Image from 'next/image';
import Link from 'next/link';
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
          src="/suggestions/suggestions.jpg"
          width={5359}
          height={3570}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/8  flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold lg:text-[54px] md:text-[42px] sm:text-[28px] text-[24px] drop-shadow-md/40 text-center leading-tight">Plan your trip & <br /> Browse Itinerary Suggestions</h1>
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
              <BreadcrumbLink render={<Link href="/suggestions" />}>
                Suggestions
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>
      <section className="grid gap-6 xl:px-20 md:px-10 gap-y-30 px-6 justify-items-center grid-cols-2 xl:grid-cols-4 sm:grid-cols-3 mt-8 mb-40">
        <figure className="max-w-[400px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/suggestions/exuma-sound" className="block size-full mb-3">
            <Image
              src="/suggestions/suggestions-exuma.jpg"
              alt=''
              width={2624}
              height={2624}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            3-day Retreat in the Exuma Sound

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Exuma, Bahamas
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[4000px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/abaco" className="block size-full mb-3">
            <Image
              src="/suggestions/abaco1.jpg"
              alt=''
              width={2808}
              height={3638}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            Sail through stunning Abaco Cays: Boat Trip

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Abaco, Bahamas
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[4000px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/grand-bahama" className="block size-full mb-3">
            <Image
              src="/suggestions/lucayanPark.jpg"
              alt=''
              width={2808}
              height={3638}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            Nature and Cave Exploration in Lucayan National Park

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Grand Bahama
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[400px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/nassau" className="block size-full mb-3">
            <Image
              src="/suggestions/nassau2.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            Experience the Heart of The Bahamas

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Nassau, Bahamas
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[400px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/cat-island" className="block size-full mb-3">
            <Image
              src="/suggestions/catIsland2.jpg"
              alt=''
              width={765}
              height={708}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            Weekend Climb to the top of The Bahamas

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Exuma, The Bahamas
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[400px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/andros" className="block size-full mb-3">
            <Image
              src="/suggestions/andros.jpg"
              alt=''
              width={1680}
              height={1258}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            3-day Diver&apos;s Paradise in Andros Blue Holes

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Andros, The Bahamas
              </h2>
            </div>
          </div>
        </figure>
        <figure className="max-w-[400px] w-full lg:max-h-[450px] md:max-h-[375px] max-h-[320px]">
          <Link href="/destinations/bimini" className="block size-full mb-3">
            <Image
              src="/suggestions/biminiSug.jpg"
              alt=''
              width={1050}
              height={1575}
              className="size-full rounded-sm object-cover"
            />
          </Link>

          <div className="flex flex-col gap-2 text-black font-bold text-[16px]">
            Your Perfect Weekend On Bimini&apos;s Open Water

            <div className="inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[#8E8E93]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <h2 className="text-[#8E8E93]">
                Bimini, Bahamas
              </h2>
            </div>
          </div>
        </figure>
      </section>
    </main>
  )
}