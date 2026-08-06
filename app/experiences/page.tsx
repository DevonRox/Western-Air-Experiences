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
import Carousel2 from "../../ui/components/Carousel2"
import Carousel3 from "../../ui/components/Carousel3"
import { ExperienceSlide } from "../../ui/components/ExperienceSlide"
import { adventure, romance, culture } from '../../lib/data/experiences';



export default function Experiences() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <Image
          src="/experiences/experiences.jpg"
          width={4163}
          height={5272}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/12 flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold md:text-[54px] sm:text-[42px] text-[28px] drop-shadow-md/40 text-center leading-tight"><span className="font-[montserrat] font-bold sm:text-[28px] text-[20px]">COUNTLESS EXPERIENCES</span> <br /> Waiting to be Discovered</h1>
        </div>
      </section>
      <section className="mt-15 xl:px-40 md:px-10 px-6 font-semibold">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/experiences" />}>
                Experiences
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>
      <section className="xl:px-40 md:px-10 px-12 mb-25 mt-10">
        <Carousel2>
          {adventure.map((exp) => (
            <ExperienceSlide key={exp.id} {...exp} />
          ))}
        </Carousel2>
      </section>
      <section className=" xl:px-40 md:px-20 px-12 mb-30">
        <Carousel3 slides={romance} />
      </section>
      <section className="xl:px-40 md:px-10 px-12 mb-25">
        <Carousel2>
          {culture.map((exp) => (
            <ExperienceSlide key={exp.id} {...exp} />
          ))}
        </Carousel2>
      </section>



    </main>
  )
}