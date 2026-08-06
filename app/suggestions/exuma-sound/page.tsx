import Image from 'next/image';
import Link from 'next/link';
import PlanTripButton from '../../../ui/components/PlanTripButton';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

type Activity = {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  timeOfDay: string;
  location: string;
  body: string[];
};

type Day = {
  id: string;
  label: string;
  activities: Activity[];
};

// Placeholder imagery — swap each `image` for the real asset once available.
const itinerary: Day[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    activities: [
      {
        id: 'nurse-sharks',
        image: '/suggestions/suggestions-exuma.jpg',
        imageAlt: '',
        title: 'Swim with Nurse Sharks',
        timeOfDay: 'Morning',
        location: 'Compass Cay, Exuma',
        body: [
          'Kick off your trip by navigating the tranquil waters of the Sound toward Compass Cay Marina. Here, you can step into the crystal-clear shallows and swim alongside a resident school of friendly, docile nurse sharks that congregate around the docks.',
        ],
      },
      {
        id: 'staniel-cay-lunch',
        image: '/suggestions/abaco1.jpg',
        imageAlt: '',
        title: 'Authentic Bahamian Eats at Staniel Cay',
        timeOfDay: 'Lunch',
        location: 'Staniel Cay, Exuma',
        body: [
          'Cruise just a few minutes south to Staniel Cay. Anchor your vessel and head to the historic Staniel Cay Yacht Club for a lunch of fresh conch fritters, grilled snapper, and a local Kalik beer, soaking in the classic yachting atmosphere.',
        ],
      },
      {
        id: 'thunderball-grotto',
        image: '/suggestions/lucayanPark.jpg',
        imageAlt: '',
        title: 'Snorkel Thunderball Grotto & Visit Pig Beach',
        timeOfDay: 'Afternoon',
        location: 'Pig Beach, Exuma',
        body: [
          'Right across from the yacht club lies Thunderball Grotto, a hollowed-out marine cave famous for its appearance in the James Bond film Thunderball. Snorkel inside at low tide to witness sunlight streaming through the ceiling into a natural, fish-filled aquarium.',
          'Finish your afternoon by heading over to Big Major Cay (Pig Beach) to watch the world-famous swimming pigs paddle out to greet your boat.',
        ],
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    activities: [
      {
        id: 'shroud-cay',
        image: '/suggestions/nassau2.jpg',
        imageAlt: '',
        title: "Explore Shroud Cay's Mangrove Rivers",
        timeOfDay: 'Morning',
        location: 'Shroud Cay, Exuma',
        body: [
          'Enter the northern, protected zone of the Exuma Cays Land and Sea Park. Shroud Cay is an uninhabited archipelago woven together by a network of natural mangrove creeks. Take a dinghy, kayak, or paddleboard through these peaceful rivers—which act as a nursery for sea turtles and conch—until you burst out onto the breathtaking “Washing Machine” beach on the Sound side.',
        ],
      },
      {
        id: 'hawksbill-picnic',
        image: '/suggestions/catIsland2.jpg',
        imageAlt: '',
        title: 'Beach Picnic at Hawksbill Cay',
        timeOfDay: 'Lunch',
        location: 'Hawksbill Cay, Exuma',
        body: [
          'Sail down to Hawksbill Cay, an enchanting, deserted island. Pack a premium cooler and set up a private canopy lunch on a crescent-shaped stretch of powder-white sand that you will likely have entirely to yourself.',
        ],
      },
      {
        id: 'ruins-sea-aquarium',
        image: '/suggestions/andros.jpg',
        imageAlt: '',
        title: 'Hike to the Ruins and Snorkel Sea Aquarium',
        timeOfDay: 'Afternoon',
        location: "O'Brien's Cay, Exuma",
        body: [
          'Stretch your legs on land by hiking to the top of Hawksbill Cay to view the historic remains of a loyalist settlement from the late 1700s, offering panoramic views of the Sound.',
          'Later, hop back in the water at O’Brien’s Cay, home to the “Sea Aquarium”—a vibrant coral reef so densely packed with colorful tropical fish that it feels like swimming inside a glass tank.',
        ],
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    activities: [
      {
        id: 'deep-sea-fishing',
        image: '/suggestions/biminiSug.jpg',
        imageAlt: '',
        title: 'Deep-Sea Fishing or Wall Diving',
        timeOfDay: 'Morning',
        location: 'Exuma, Bahamas',
        body: [
          'Take advantage of the Sound’s dramatic topography. Spend the morning trolling the deep-water drop-off for world-class sport fish like mahi-mahi, wahoo, and yellowfin tuna. If you prefer diving, explore the edge of the Sound where dramatic coral walls plunge into the deep blue abyss, offering a chance to spot reef sharks, eagle rays, and massive sea fans.',
        ],
      },
      {
        id: 'normans-cay-lunch',
        image: '/suggestions/romance1.jpg',
        imageAlt: '',
        title: "Beachside Dining at Norman's Cay",
        timeOfDay: 'Lunch',
        location: "Norman's Cay, Exuma",
        body: [
          'Head toward Norman’s Cay and grab lunch at MacDuff’s Restaurant, a charming beachfront spot known for its casual elegance and excellent fish tacos.',
        ],
      },
      {
        id: 'sunken-plane',
        image: '/suggestions/abacoSug.jpg',
        imageAlt: '',
        title: 'Sunken Plane Snorkel & Pipe Creek Sandbar',
        timeOfDay: 'Afternoon',
        location: 'Exuma, Bahamas',
        body: [
          'Snorkel the shallow waters just off Norman’s Cay to explore a sunken Curtiss C-46 airplane, a relic from the island’s colorful 1980s history that has transformed into a thriving artificial reef.',
          'Conclude your journey by cruising down to the spectacular sandbars of Pipe Creek. At low tide, the water recedes to reveal miles of pristine, undulating white sandbars surrounded by ankle-deep turquoise water—the ultimate spot to relax, wade, and take in the sheer vastness of the Bahamas.',
        ],
      },
    ],
  },
];

function PinIcon({ className = "size-5 stroke-[#8E8E93]" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

function ActivityRow({ activity }: { activity: Activity }) {
  return (
    <article className="grid gap-6 md:grid-cols-2 md:gap-12">
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm">
        <Image
          src={activity.image}
          alt={activity.imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-col border-t border-gray-200 pt-5">
        <h3 className="text-2xl font-bold leading-tight">{activity.title}</h3>
        <p className="mt-2 text-xs font-semibold text-[#8E8E93]">{activity.timeOfDay}</p>

        <div className="mt-3 h-px w-full bg-gray-200" />

        <div className="mt-3 inline-flex items-center gap-1">
          <PinIcon className="size-4 shrink-0 stroke-[#8E8E93]" />
          <p className="text-sm font-semibold text-[#8E8E93]">{activity.location}</p>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {activity.body.map((paragraph, i) => (
            <p key={i} className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ExumaSound() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <Image
          src="/suggestions/suggestions-exuma.jpg"
          width={2624}
          height={2624}
          alt=''
          className="max-h-[900px] w-full object-cover"
        />
        <div className="absolute inset-0 z-10 translate-y-1/8  flex flex-col justify-center px-12 text-white items-center gap-4">
          <h1 className="font-extrabold lg:text-[54px] md:text-[42px] sm:text-[28px] text-[24px] drop-shadow-md/40 text-center leading-tight">3-day Retreat in<br /> The Exuma Sound</h1>
          <div className="inline-flex">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-[white]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            <h2 className="text-[white] font-semibold">
              Exuma, Bahamas
            </h2>
          </div>
        </div>
      </section>

      <div className="border-b border-gray-200">
        <div className="xl:px-20 md:px-10 px-6">
          <span className="inline-block border-b-2 border-black py-4 text-sm font-semibold">
            Overview
          </span>
        </div>
      </div>

      <section className="mt-10 xl:px-20 md:px-10 px-6">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              The Exuma Sound is a massive, deep-water basin in The Bahamas, bordered by the spectacular 365 cays of the Exuma island chain to the west and Eleuthera and Cat Island to the east. It is a stunning geographical marvel where the shallow, brilliant turquoise waters of the Great Bahama Bank suddenly plummet into a deep oceanic trench reaching depths of up to 6,000 feet.
            </p>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              For travelers, the Exuma Sound serves as a legendary marine highway. It provides unmatched deep-sea fishing, sheer wall diving, and seamless yachting routes, while its fringing cays offer pristine sandbars, hidden marine caves, and world-famous wildlife encounters.
            </p>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Here is a curated 3-day itinerary designed to showcase the very best of the Exuma Sound, utilizing a boat charter to maximize your time on the water.
            </p>
          </div>

          <div className="flex flex-col gap-8 md:items-end">
            <div className="font-semibold">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Suggestions</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>

            <PlanTripButton className="rounded-sm bg-black px-10 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gray-800" />
          </div>
        </div>
      </section>

      {itinerary.map((day) => (
        <section key={day.id} className="mt-20 xl:px-20 md:px-10 px-6">
          <h2 className="text-3xl font-bold md:text-4xl">{day.label}</h2>
          <div className="mt-3 h-0.5 w-10 bg-gray-300" />

          <div className="mt-8 flex flex-col gap-12">
            {day.activities.map((activity) => (
              <ActivityRow key={activity.id} activity={activity} />
            ))}
          </div>
        </section>
      ))}

      <div className="mb-30" />
    </main>
  )
}
