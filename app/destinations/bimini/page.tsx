import Image from 'next/image';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function BiminiPage() {
  return (
    <main>
      <section className="relative">
        <Image
          src="/desti-heroSection.jpg"
          width={5359}
          height={3570}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/12 flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold md:text-[54px] sm:text-[42px] text-[28px] drop-shadow-md/40 text-center leading-[1]"> Bimini <br /> <span className="font-[montserrat] font-bold sm:text-[28px] text-[20px]">SPORT FISHING CAPTIAL OF THE WORLD</span></h1>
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
              <BreadcrumbPage>Bimini</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-6 text-[36px] font-extrabold">Bimini</h1>
        <p className="mt-4 max-w-2xl text-[#8E8E93] text-[16px]">
          The closest Bahamian island to the United States. Famous as the Sport Fishing Capital of the World.
        </p>
      </section>
    </main>
  )
}
