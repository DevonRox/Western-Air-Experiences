"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import { useState } from 'react';
import NavMenu from './NavMenu';
import { useTripContext } from '../context/TripContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { open } = useTripContext();

  return (
    <>
      <header className="flex items-center lg:justify-around z-50 inset-x-0 top-4 absolute justify-between px-12">
        <Link href="/">
          <Image
            src="/placeholder-2.png"
            alt="Western Air Experiences White Logo"
            width={233}
            height={80}
            className="w-34 h-auto"
            quality={75}
          />
        </Link>
        <nav className="hidden lg:flex gap-6" >
          <Link href='/destinations' className="text-white font-bold ">
            Destinations
          </Link>
          <Link href='/experiences' className="text-white font-bold">
            Experiences
          </Link>
          <Link href='/suggestions' className="text-white font-bold">
            Suggestions
          </Link>
        </nav>
        <div className="inline-flex gap-2">
          <div className="hidden md:block">
            <Button onClick={open} className="bg-white text-[13px] size-md text-black py-5 px-6 font-semibold">
              Create a trip
            </Button>
          </div>
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2">
            <Image
              src="/hamburger-menu.png"
              alt="Hamburger menu for mobile screens"
              width={18}
              height={14}
            />
          </button>
        </div>

      </header>

      <NavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}