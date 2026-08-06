import Image from 'next/image';
import Link from 'next/link';
import Carousel2 from '../../../ui/components/Carousel2'
import { ExperienceSlide, ExperiencesSlideReverse } from '../../../ui/components/ExperienceSlide';
import { montserrat } from '../../../ui/fonts';
import { abacoRestaurants } from '../../../lib/data/restaurants';
import { abacoHotels } from '../../../lib/data/hotels';
import { ChevronRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"



export default function AbacoPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <Image
          src="/destinations/abaco-hero.jpg"
          width={5359}
          height={3570}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/8 flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold md:text-[54px] sm:text-[42px] text-[28px] drop-shadow-md/40 text-center leading-[1]"> Abaco <br /> <span className="font-[montserrat] font-bold sm:text-[28px] text-[20px]">BOATING CAPITAL OF THE BAHAMAS</span></h1>
        </div>
      </section>
      <section className="mt-10 xl:px-40 md:px-10 px-6 font-semibold">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/destinations" />}>Destinations</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Abaco</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>
      <div className="grid gap-16 md:grid-cols-2 md:items-center mt-10 xl:px-40 md:px-10 px-12">
        <div className="order-2 flex flex-col gap-3 md:order-0">
          <p className="text-md font-[montserrat] font-medium text-[#8E8E93]">
            120 mile chain of
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Paradise
          </h2>
          <p className="font-semibold text-[#8E8E93]">
            Known as the Boating Capital of The Bahamas, this stunning 120-mile island chain offers a flawless, naturally protected sailing ground steeped in rich history. Abaco is the second largest island in The Bahamas, made up of two main islands — Great Abaco and Little Abaco — along with a string of beautiful offshore cays.
          </p>
          <Link href='' className="mt-2 inline-flex items-center gap-0.5 font-semibold text-[#DA0C0C]">
            Start Planning
            <ChevronRight className="size-4" />
          </Link>
        </div>

        <div className="order-1 relative aspect-[4/3] overflow-hidden md:order-0">
          <Image
            src='/destinations/abaco-aerial.png'
            alt='Aerial view of a neighborhood in Abaco, Bahamas'
            fill
            className="object-cover rounded-br-[10vw]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
      <div className="relative mt-25 xl:px-40 md:px-10 px-12">
        <div className="relative aspect-video w-full overflow-hidden rounded-md">
          <Image
            src="/destinations/abaco-scuba.jpg"
            alt="Aerial view of a neighborhood in Abaco, Bahamas"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="mt-6 xl:absolute xl:left-40 xl:right-40 xl:bottom-0 xl:mt-0 xl:max-w-md xl:rounded-tr-[7vw] xl:bg-white xl:p-8">
          <h2 className="text-2xl font-bold leading-tight xl:text-3xl">
            Explore the Catacombs
          </h2>
          <p className="mt-3 text-[#8E8E93] font-semibold xl:mt-4">
            Just a short boat ride from Great Abaco’s main hubs, The Catacombs stands as one of the most mesmerizing, shallow dive sites nestled right off the shores of Green Turtle Cay. This sun-splattered coral garden is famous for its intricate, wave-carved tunnels that create a breathtaking, cathedral-like experience underwater.
          </p>
          <Link
            href="/experiences"
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#DA0C0C] px-6 py-2 font-semibold text-[#DA0C0C] xl:gap-0.5 xl:border-0 xl:px-0 xl:py-0"
          >
            View Story
            <ChevronRight className="size-4" />
          </Link>
        </div>
      </div>
      <section className="mt-25 xl:px-40 md:px-10 px-12">
        <Carousel2>
          {abacoRestaurants.map((exp) => (
            <ExperienceSlide key={exp.id} {...exp} />
          ))}
        </Carousel2>
      </section>
      <section className="mt-25 mb-20 xl:px-40 md:px-10 px-12">
        <Carousel2 reverse>
          {abacoHotels.map((exp) => (
            <ExperiencesSlideReverse key={exp.id} {...exp} />
          ))}
        </Carousel2>
      </section>
    </main>
  )
}
