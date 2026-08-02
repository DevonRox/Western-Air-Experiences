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

const adventure = [
  {
    id: "activity1",
    image: "/experiences/adventure1.jpg",
    imageAlt: "Joyful interaction between a man and a swimming pig",
    eyebrow: "Adventure",
    heading: "Boating & Fishing",
    description: "Why stay in just one paradise when you can experience dozens? Island hopping through The Bahamas is the ultimate tropical adventure, offering a seamless journey from the bustling energy of Nassau to the untouched, serene beauty of the Out Islands. In a single trip, you can feel the unique pink sands of Harbour Island under your feet, swim alongside the famous friendly pigs in Exuma, and dive into the deep blue caverns of the Abacos.",
    href: ""
  },
  {
    id: "activity2",
    image: "/experiences/diving2.jpg",
    imageAlt: "Two friends snorkeling in The Bahamas",
    eyebrow: "Adventure",
    heading: "Diving",
    description: "Plunge into an underwater wonderland teeming with life across the turquoise waters of The Bahamas. Descend along dramatic ocean walls, weave through sunlit coral reefs, and explore eerie historic shipwrecks scattered across the seabed. Whether you are diving into the mysterious depths of world-famous blue holes or swimming alongside gentle sea turtles and majestic sharks, every dive offers an unforgettable encounter with the wild ocean",
    href: ""
  },
  {
    id: "activity3",
    image: "/experiences/statueCropped.jpg",
    imageAlt: "Ocean atlas statue in The Bahamas",
    eyebrow: "Adventure",
    heading: "World’s largest underwater statue",
    description: "Descend beneath the turquoise waves off the western coast of New Providence to witness one of the most awe-inspiring underwater spectacles on Earth: the Ocean Atlas. Created by renowned eco-artist Jason deCaires Taylor, this monumental, 18-foot-tall sculpture is the world's largest underwater statue, depicting a young Bahamian girl carrying the weight of the ocean on her shoulders.",
    href: ""
  }
]

const romance = [
  {
    id: "romance1",
    image: "/experiences/honeymoon.jpg",
    imageAlt: "Couple enjoying a soothing spa in The Bahamas",
    eyebrow: "Romance",
    heading: "Honeymoon in Paradise",
    description: "Escape into a world of shared luxury and deep relaxation at ESPA Baha Mar, a stunning sanctuary specifically designed to elevate your romantic getaway. Set against sweeping views of the turquoise ocean, this world-class oasis offers couples a serene retreat from the energy of the resort. ",
    href: ""
  },
  {
    id: "romance2",
    image: "/experiences/espa.jpg",
    imageAlt: "Couple enjoying a soothing spa in The Bahamas",
    eyebrow: "Romance",
    heading: "ESPA at Bahamar",
    description: "Escape into a world of shared luxury and deep relaxation at ESPA Baha Mar, a stunning sanctuary specifically designed to elevate your romantic getaway. Set against sweeping views of the turquoise ocean, this world-class oasis offers couples a serene retreat from the energy of the resort. ",
    href: ""
  }
]

const culture = [
  {
    id: "culture1",
    image: "/experiences/junkanoo2.jpg",
    imageAlt: "Junkanoo in The Bahamas",
    eyebrow: "Food & Culture",
    heading: "Junkanoo on Bay Street",
    description: "Escape into a world of shared luxury and deep relaxation at ESPA Baha Mar, a stunning sanctuary specifically designed to elevate your romantic getaway. Set against sweeping views of the turquoise ocean, this world-class oasis offers couples a serene retreat from the energy of the resort. ",
    href: ""
  },
  {
    id: "food1",
    image: "/experiences/fishfry.webp",
    imageAlt: "Junkanoo in The Bahamas",
    eyebrow: "Food & Culture",
    heading: "Visit the Fish Fry",
    description: "Escape into a world of shared luxury and deep relaxation at ESPA Baha Mar, a stunning sanctuary specifically designed to elevate your romantic getaway. Set against sweeping views of the turquoise ocean, this world-class oasis offers couples a serene retreat from the energy of the resort. ",
    href: ""
  }
]


export default function Experiences() {
  return (
    <main>
      <section className="relative">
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