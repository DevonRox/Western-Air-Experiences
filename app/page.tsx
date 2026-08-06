import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button"
import Carousel from "../ui/components/Carousel";
import StoryCard from "../ui/components/StoryCard";
import HeroSearch from "../ui/components/HeroSearch";
import { destinations } from "../lib/data/destinations";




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
          <h1 className="font-extrabold md:text-[48px] sm:text-[32px] text-[28px] drop-shadow-md/40 text-center leading-tight">Explore The Bahama Islands <br /> with Western Air</h1>
          <HeroSearch />
        </div>
      </section>
      <section className="mt-10 xl:px-40 md:px-10 px-6">
        <div className="flex justify-between flex-col md:flex-row md:items-center">
          <div className="flex flex-col md:w-[40%] gap-2">
            <h2 className="font-semibold md:text-[40px] flex leading-tight text-[30px]">
              Find Where We Fly
            </h2>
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
        <div className="grid sm:grid-cols-2 grid-row-2 gap-2 ">
          <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/home-plane.jpg"
              width={1568}
              height={1045}
              alt=''
              className="sm:size-full rounded-xs h-[300px] w-full object-cover"
            />

            <figcaption className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
              Routes
            </figcaption>
            <div className="absolute z-10 top-1.5 md:top-3 md:right-3 right-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
              </svg>
            </div>
          </figure>
          <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/beaches-2.jpg"
              width={1680}
              height={1121}
              alt=''
              className="sm:size-full rounded-xs h-[300px] w-full object-cover"
            />

            <figcaption className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
              Beaches
            </figcaption>
            <div className="absolute z-10 top-1.5 md:top-3 md:right-3 right-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
              </svg>
            </div>
          </figure>
        </div>
        <div className="grid sm:grid-cols-2 grid-row-2 gap-2">
          <div className="grid sm:grid-cols-[2fr_3fr] grid-row-2 gap-2">
            <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-fun.jpg"
                width={3091}
                height={4636}
                alt=''
                className="sm:size-full rounded-xs h-[300px] w-full object-cover object-[center_30%]"
              />

              <figcaption className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
                Fun
              </figcaption>
              <div className="absolute z-10 top-1.5 md:top-3 md:right-1.75 right-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </figure>
            <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-romance-2.jpg"
                width={1680}
                height={1121}
                alt=''
                className="size-full object-cover rounded-xs "
              />

              <figcaption className="absolute md:top-1.5 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
                Romance
              </figcaption>
              <div className="absolute z-10 top-1.5 md:top-3 md:right-1.75 right-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </figure>
          </div>
          <div className="grid sm:grid-cols-[2fr_3fr] grid-row-2 gap-2">
            <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/adventure-2.jpg"
                width={2398}
                height={1853}
                alt=''
                className="sm:size-full rounded-xs h-[300px] w-full object-cover"
              />

              <figcaption className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
                Adventure
              </figcaption>
              <div className="absolute z-10 top-1.5 md:top-3 md:right-1.75 right-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </figure>
            <figure className="relative transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/home-food.jpg"
                width={1568}
                height={1045}
                alt=''
                className="sm:size-full rounded-xs h-[300px] w-full object-cover"
              />

              <figcaption className="absolute md:top-3 md:left-3 top-1.5 left-1 z-10 rounded-full px-2 py-1 xl:text-[26px] text-[14px] lg:text-lg font-bold text-white">
                Food & Culture
              </figcaption>
              <div className="absolute z-10 top-1.5 md:top-3 md:right-1.75 right-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-300 rotate-45">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </figure>
          </div>
        </div>

      </section>
      <section className="grid sm:grid-cols-3 grid-cols-2 justify-items-stretch gap-4 px-6 mt-10 xl:px-40">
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

          <a href='https://www.westernairbahamas.com/' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5 text-sm">
            Click here
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </a>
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

          <Link href='/experiences' className="inline-flex text-[#DA0C0C]  font-semibold items-center gap-0.5 text-sm">
            Click here
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="size-3.75 translate-y-px">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>
      </section>
      <section className=" xl:px-40 md:px-10 sm:mt-30 px-6 mt-15">
        <div className="relative max-h-[500px] overflow-hidden rounded-md">
          <Image
            src="/home-section2.jpg"
            alt=""
            width={5474}
            height={3070}
            className="h-[70%] object-cover rounded-md"
          />

          <div className="absolute z-10 top-[20%] left-[10%] flex flex-col gap-6 items-start">
            <h2 className="font-bold xl:text-[48px] md:text-[34px] sm:text-[28px] text-[20px] text-left leading-tight  text-white  ">
              Build your ideal <br /> trip with our <br /> Itinerary Builder!
            </h2>

            <Button
              render={<Link href="/suggestions" />}
              nativeButton={false}
              className="bg-white md:text-[14px] text-[12px] size-md text-black py-7 px-6 font-semibold rounded-sm"
            >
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
            <h2 className="font-semibold xl:text-[30px] md:text-[24px] flex leading-tight text-[20px]">
              Plan your vacations and connect them seamlessly with Western Air routes
            </h2>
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
          {destinations.map((story) => (
            <StoryCard key={story.id} {...story} />
          ))}
        </Carousel>
      </section>
    </main>
  );
}