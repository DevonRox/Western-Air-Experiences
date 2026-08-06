export type Destination = {
  id: string;
  image: string;
  imageAlt: string;
  name: string;
  description: string;
  href: string;
  lat: number;
  lng: number;
}

export const destinations: Destination[] = [
  {
    id: 'Nassau', image: '/nassau-home.png', imageAlt: 'Nassau', name: 'Nassau',
    description: 'Capital of The Bahamas; home to ~74% of the national population.',
    href: '', lat: 25.0480, lng: -77.3554
  },
  {
    id: 'Exuma', image: '/exuma-home.png', imageAlt: 'Exuma', name: 'Exuma',
    description: "A chain of 365 islands and cays with waters 'visible from outer space.'",
    href: '', lat: 23.5167, lng: -75.7667
  },
  {
    id: 'Grand Bahama', image: '/freeport-home.png', imageAlt: 'Nassau', name: 'Grand Bahama',
    description: "The Bahamas' second- largest city and Western Air's northern hub.",
    href: '', lat: 26.5333, lng: -78.7000
  },
  {
    id: 'Eleuthera', image: '/eleuthera-home.png', imageAlt: 'Eleuthera', name: 'Eleuthera',
    description: "Pink Sand, Glass Windows & Pineapple Country",
    href: '', lat: 25.1970, lng: -76.1670
  },
  {
    id: 'Abaco', image: '/abaco-4.jpg', imageAlt: 'Aerial shot of a boat floating in the turquoise waters of the Bahamas', name: 'Abaco',
    description: 'World-renowned as a premier boating, sailing, and fishing paradise.',
    href: '/destinations/abaco', lat: 26.5412, lng: -77.0636
  },
  {
    id: 'Bimini', image: '/bimini-2.jpg', imageAlt: 'Stunning aerial view of Bimini lighthouse surrounded by turquoise ocean waters,', name: 'Bimini',
    description: 'The closest Bahamian island to the United States. Famous as the Sport Fishing Capital of the World.',
    href: '', lat: 25.7300, lng: -79.2900
  },
  {
    id: 'Andros', image: '/androsHome.jpg', imageAlt: 'Aerial shot of Caerula Mar Club on South Andros Island', name: 'Andros',
    description: "The blue hole capital of the planet, and home to the world's third- largest barrier reef.",
    href: '', lat: 24.7000, lng: -77.7667
  },
  {
    id: 'Cat Island', image: '/catIsland-home.jpg', imageAlt: '', name: 'Cat Island',
    description: "Home to the highest point in The Bahamas-Mount Alvernia at 206 feet above sea level",
    href: '', lat: 24.3000, lng: -75.5167
  },
  {
    id: 'Fort-Lauderdale', image: '/ft-home2.jpg', imageAlt: 'Aerial view of a Fort Lauderdale beach on a busy day', name: 'Fort Lauderdale',
    description: "A major coastal city in Florida, known as the Venice of America",
    href: '', lat: 26.1224, lng: -80.1373
  },
]
