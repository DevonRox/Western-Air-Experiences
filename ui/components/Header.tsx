import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <>
      <header>
        <Link href="/">
          <Image
            src
            alt="Western Air Experiences White Logo"
          />
        </Link>
        <div className="text-white">
          <Link href='/destinations'>
            Destinations
          </Link>
          <Link href='/experiences'>
            Experiences
          </Link>
          <Link href='/suggestions'>
            Suggestions
          </Link>
        </div>
        <div>
          <button>Create a trip</button>
        </div>
      </header>
    </>
  )
}