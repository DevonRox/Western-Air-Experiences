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

export default function NassauPage() {
  return (
    <main>
      <section className="relative">
        <Image
          src="/destinations/nassau.jpg"
          alt=''
          width={2808}
          height={3638}
          className="max-h-125 w-full object-cover"
        />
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
              <BreadcrumbPage>Nassau</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-6 text-[36px] font-extrabold">Nassau</h1>
        <p className="mt-4 max-w-2xl text-[#8E8E93] text-[16px]">
          Capital of The Bahamas; home to ~74% of the national population.
        </p>
      </section>
    </main>
  )
}
