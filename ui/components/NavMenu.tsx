"use client";

import Link from "next/link";
import { Compass, Lightbulb, MapPin, X } from "lucide-react";
import { useTripContext } from "../context/TripContext";

type NavMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navLinks = [
  { href: "/destinations", label: "Destinations", Icon: MapPin },
  { href: "/experiences", label: "Experiences", Icon: Compass },
  { href: "/suggestions", label: "Suggestions", Icon: Lightbulb },
];

export default function NavMenu({ isOpen, onClose }: NavMenuProps) {
  const { open } = useTripContext();

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
    >
      {/* backdrop — clicking it closes the menu */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* the actual panel */}
      <div
        className={`absolute left-0 top-0 flex h-full w-[75%] max-w-xs flex-col bg-white p-6 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-1 transition-transform duration-150 hover:scale-125 hover:bg-gray-100 active:scale-90"
          >
            <X className="size-6" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col gap-6">
          {navLinks.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 text-xl font-semibold transition-opacity hover:opacity-60"
              onClick={onClose}
            >
              <Icon className="size-5 text-gray-500" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="my-6 h-px bg-gray-200" />

        <div className="mt-auto flex flex-col gap-6">
          <div className="md:hidden">
            <button
              onClick={() => { onClose(); open(); }}
              className="block w-full rounded-full bg-black py-3 text-center font-semibold text-white"
            >
              Create a trip
            </button>
          </div>

          <div className="flex flex-col gap-2 text-sm text-gray-400 font-semibold">
            <div className="flex gap-4">
              <Link href="/privacy-policy" onClick={onClose} className="hover:text-gray-600">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" onClick={onClose} className="hover:text-gray-600">
                Terms of Service
              </Link>
            </div>
            <p>© {new Date().getFullYear()} Western Air Limited</p>
          </div>
        </div>
      </div>
    </div>
  );
}