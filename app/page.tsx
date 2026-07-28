import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button"
import Carousel from "../ui/components/Carousel";
import StoryCard from "../ui/components/StoryCard";

const stories = [
  {
    id: 'Nassau',
    image: '/nassau-home.png',
    imageAlt: 'Nassau',
    name: 'Nassau',
    description: 'Capital of The Bahamas; home to ~74% of the national population.',
    href: ''
  },
  {
    id: 'Exuma',
    image: '/exuma-home.png',
    imageAlt: 'Exuma',
    name: 'Exuma',
    description: "A chain of 365 islands and cays with waters 'visible from outer space.'",
    href: ''
  },
  {
    id: 'Grand Bahama',
    image: '/freeport-home.png',
    imageAlt: 'Nassau',
    name: 'Grand Bahama',
    description: "The Bahamas' second- largest city and Western Air's northern hub.",
    href: ''
  },
  {
    id: 'Eleuthera',
    image: '/eleuthera-home.png',
    imageAlt: 'Eleuthera',
    name: 'Eleuthera',
    description: "Pink Sand, Glass Windows & Pineapple Country",
    href: ''
  },
  {
    id: 'Abaco',
    image: '/abaco-4.jpg',
    imageAlt: 'Aerial shot of a boat floating in the turquoise waters of the Bahamas',
    name: 'Abaco',
    description: 'World-renowned as a premier boating, sailing, and fishing paradise.',
    href: ''
  },
  {
    id: 'Bimini',
    image: '/bimini-2.jpg',
    imageAlt: 'Stunning aerial view of Bimini lighthouse surrounded by turquoise ocean waters,',
    name: 'Bimini',
    description: 'The closest Bahamian island to the United States. Famous as the Sport Fishing Capital of the World.',
    href: ''
  },
  {
    id: 'Andros',
    image: '/androsHome.jpg',
    imageAlt: 'Aerial shot of Caerula Mar Club on South Andros Island',
    name: 'Andros',
    description: "The blue hole capital of the planet, and home to the world's third- largest barrier reef.",
    href: ''
  },
  {
    id: 'Cat Island',
    image: '/catIsland-home.jpg',
    imageAlt: '',
    name: 'Cat Island',
    description: "Home to the highest point in The Bahamas-Mount Alvernia at 206 feet above sea level",
    href: ''
  },
  {
    id: 'Fort-Lauderdale',
    image: '/ft-home2.jpg',
    imageAlt: 'Aerial view of a Fort Lauderdale beach on a busy day',
    name: 'Fort Lauderdale',
    description: "A major coastal city in Florida, known as the Venice of America",
    href: ''
  },

]


export default function HomePage() {
  return (
    <main className="mb-10">
      <section className="relative">
        <Image
          src="/homepage-hero.jpg"
          width={1439}
          height={919}
          alt=''
          className="size-full"
        />
        <div className="absolute inset-0 z-10 flex flex-col justify-center px-12 text-white items-center gap-4">
          <p className="font-extrabold md:text-[48px] sm:text-[32px] text-[28px] drop-shadow-md/40 text-center leading-tight">Explore The Bahama Islands <br /> with Western Air</p>
          <input
            type="text"
            placeholder="Tell us what you're looking for..."
            className="hidden bg-white/25 font-inherit sm:flex shadow-sm/15 border-none w-full lg:max-w-xl md:max-w-lg max-w-xs rounded-2xl py-3 px-6 xl:py-4 placeholder:text-gray-400 text-[13px] font-semibold" />
        </div>
      </section>
      <section className="mt-10 xl:px-40 md:px-10 px-6">
        <div className="flex justify-between flex-col md:flex-row md:items-center">
          <div className="flex flex-col md:w-[40%] gap-2">
            <p className="font-semibold md:text-[40px] flex leading-tight text-[30px]">
              Find Where We Fly
            </p>
            <p className="md:hidden text-[#8E8E93] font-semibold text-[16px]">
              Welcome to Western Air's experiences/itinerary website, where you can plan vacations, trips, or getaways and seamlessly connect them to Western Air routes.
            </p>
            <Link href='/destinations' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5">
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          </div>
          <div className="md:w-[50%]">
            <p className="hidden md:flex text-[#8E8E93] font-semibold text-[16px]">
              Welcome to Western Air's experiences/itinerary website, where you can plan vacations, trips, or getaways and seamlessly connect them to Western Air routes. Whether you're chasing world-class bonefishing on remote flats, pink-sand beaches in Eleuthera, the legendary swimming pigs of Exuma, or the boating paradise of Abaco — our routes put every island within easy reach. We provide access to all of it.
            </p>
          </div>
        </div>
      </section>
      <section className="grid grid-row-2 xl:px-40 px-6 mt-12 gap-2">
        <section className="grid grid-cols-2 gap-2 ">
          <div className="relative transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/home-plane.jpg"
              width={1568}
              height={1045}
              alt=''
              className="size-full rounded-xs "
            />

            <p className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
              Routes
            </p>
          </div>
          <div className="relative transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/beaches-2.jpg"
              width={1680}
              height={1121}
              alt=''
              className="size-full object-cover rounded-xs "
            />

            <p className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
              Beaches
            </p>
          </div>
        </section>
        <div className="grid grid-cols-2 gap-2">
          <div className="grid grid-cols-[2fr_3fr] gap-2">
            <div className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-fun.jpg"
                width={3091}
                height={4636}
                alt=''
                className="w-full h-auto rounded-xs "
              />

              <p className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
                Fun
              </p>
            </div>
            <div className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-romance-2.jpg"
                width={1680}
                height={1121}
                alt=''
                className="size-full object-cover rounded-xs "
              />

              <p className="absolute md:top-1.5 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
                Romance
              </p>
            </div>
          </div>
          <div className="grid grid-cols-[2fr_3fr] gap-2">
            <div className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-adventure.png"
                width={1568}
                height={1045}
                alt=''
                className="size-full rounded-xs "
              />

              <p className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
                Adventure
              </p>
            </div>
            <div className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-food.jpg"
                width={1568}
                height={1045}
                alt=''
                className="size-full object-cover rounded-xs "
              />

              <p className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[22px] lg:text-lg font-bold text-white">
                Food & Culture
              </p>
            </div>
          </div>
        </div>

      </section>
      <section className="grid grid-cols-3 justify-items-stretch gap-4 px-6 mt-10 xl:px-40">
        <div className="flex flex-col gap-2">
          <Image
            src="/home-svg-1.svg"
            alt=''
            width={48}
            height={40}
          />

          <p className="font-medium text-sm">
            <span className="font-bold">Not sure where to start?</span>  <br />Ask our AI agent for help!
          </p>

          <Link href='/destinations' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5 text-sm">
            Plan your trip
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <Image
            src="/home-svg-2.svg"
            alt=''
            width={48}
            height={40}
          />

          <p className="font-medium text-sm">
            <span className="font-bold">Want to learn more?</span>  <br />Click here to learn about Western Air's operations.
          </p>

          <Link href='/destinations' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5 text-sm">
            Click here
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <Image
            src="/home-svg-3.svg"
            alt=''
            width={48}
            height={40}
          />

          <p className="font-medium text-sm">
            <span className="font-bold">Want to find more experiences</span>  <br />From local favorites to relaxing retreats we have it all
          </p>

          <Link href='/destinations' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5 text-sm">
            Plan your trip
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>
      </section>
      <section className=" xl:px-40 md:px-10 mt-30 px-6">
        <div className="relative max-h-[500px] overflow-hidden rounded-md">
          <Image
            src="/home-section2.jpg"
            alt=""
            width={5474}
            height={3070}
            className="h-[70%] object-cover rounded-md"
          />

          <div className="absolute z-10 top-[20%] left-[10%] flex flex-col gap-6 items-start">
            <p className="font-bold xl:text-[48px] md:text-[34px] sm:text-[28px] text-[20px] text-left leading-tight  text-white  ">
              Build your ideal <br /> trip with our <br /> Itinerary Builder!
            </p>

            <Button className="bg-white md:text-[16px] text-[12px] size-md text-black py-7 px-6 font-semibold rounded-sm">
              Browse Suggestions
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Button>
          </div>

          <Image
            src="/placeholder-2.png"
            alt="Western Air Experiences White Logo"
            width={233}
            height={80}
            className="absolute z-10 bottom-[10%] right-[5%] h-auto w-[120px]"
            quality={75}
          />
        </div>

      </section>
      <section className="flex flex-col mt-20 xl:px-40 md:px-10 px-6">
        <div className="flex justify-between flex-col md:flex-row md:items-center">
          <div className="flex flex-col md:w-[45%] gap-4">
            <p className="font-semibold xl:text-[30px] md:text-[24px] flex leading-tight text-[20px]">
              Plan your vacations and connect them seamlessly with Western Air routes
            </p>
            <p className="md:hidden text-[#8E8E93] font-semibold text-[16px]">
              Western Air connects you to the very best of the Bahamian archipelago. We are proud to serve nine destinations across the Bahamas.
            </p>
            <Link href='/destinations' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5">
              Begin
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Link>

          </div>
          <div className="md:w-[48%]">
            <p className="hidden md:flex text-[#8E8E93] font-semibold text-[16px]">
              Western Air connects you to the very best of the Bahamian archipelago. We are proud to serve nine destinations across the Bahamas.
            </p>
          </div>
        </div>

      </section>
      <section className="mt-15 xl:pl-40 md:pl-10 pl-6">
        <Carousel>
          {stories.map((story) => (
            <StoryCard key={story.id} {...story} />
          ))}
        </Carousel>
      </section>
    </main>
  );
}