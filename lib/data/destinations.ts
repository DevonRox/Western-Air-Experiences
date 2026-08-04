export type Destination = {
  id: string;
  image: string;
  imageAlt: string;
  name: string;
  description: string;
  href: string;
}

export const destinations: Destination[] = [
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