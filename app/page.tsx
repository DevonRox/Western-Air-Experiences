import Image from 'next/image';

export default function HomePage() {
  return (
    <main>
      <section className="relative">
        <Image
          src="/homepage-hero.jpg"
          width={1439}
          height={919}
          alt=''
          className="size-full"
        />
        <div className="absolute inset-0 z-10 flex flex-col justify-center px-12 text-white items-center gap-4">
          <p className="font-extrabold md:text-[48px] sm:text-[32px] text-[20px] drop-shadow-md/40 text-center leading-tight">Explore The Bahama Islands <br /> with Western Air</p>
          <input
            type="text"
            placeholder="Tell us what you're looking for..."
            className="hidden bg-white/25 font-inherit sm:flex shadow-sm/15 border-none w-full lg:max-w-xl md:max-w-lg max-w-xs rounded-2xl py-3 px-6 xl:py-4 placeholder:text-gray-400 text-[13px] font-semibold" />
        </div>
      </section>
      <section>
        <div>
          <div>

          </div>
          <div>

          </div>
        </div>
      </section>
    </main>
  );
}