import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <>
      <header className="flex items-center pt-3 justify-around">
        <Link href="/">
          <Image
            src="/placeholder-logo-white.png"
            alt="Western Air Experiences White Logo"
            width={180}
            height={160}
            className="w-36 h-auto"
          />
        </Link>
        <nav className="flex gap-4" >
          <Link href='/destinations' className="text-white font-semibold ">
            Destinations
          </Link>
          <Link href='/experiences' className="text-white font-semibold">
            Experiences
          </Link>
          <Link href='/suggestions' className="text-white font-semibold">
            Suggestions
          </Link>
        </nav>
        <div>
          <Button className="bg-white text-[13px] size-md text-black py-5 px-6 font-semibold">
            Create a trip
          </Button>
        </div>
      </header>
    </>
  )
}