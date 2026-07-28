import Image from 'next/image';
import Link from 'next/link';

export default function DestinationsPage() {
  return (
    <main>
      <section className="relative">
        <Image
          src="/desti-heroSection.jpg"
          width={5359}
          height={3570}
          alt=''
          className="max-h-[1330px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold md:text-[48px] sm:text-[32px] text-[28px] drop-shadow-md/40 text-center leading-tight">See all of our <br /> Travel Destinations</h1>
        </div>
      </section>
    </main>
  )
}