export type Route = {
  origin: string;
  destination: string;
  durationMinutes: number;
  frequency: string; // e.g. "Daily", "3x weekly"
  aircraft: string;
};

export const routes: Route[] = [
  {
    origin: "Nassau",
    destination: "Grand Bahama",
    durationMinutes: 40,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Fort Lauderdale",
    durationMinutes: 65,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Abaco",
    durationMinutes: 35,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Andros",
    durationMinutes: 30,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Exuma",
    durationMinutes: 35,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Eleuthera",
    durationMinutes: 30,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Bimini",
    durationMinutes: 30,
    frequency: "Daily",
    aircraft: "Cessna 208 Caravan"
  },
  {
    origin: "Nassau",
    destination: "Cat Island",
    durationMinutes: 45,
    frequency: "3x weekly",
    aircraft: "Cessna 208 Caravan"
  },
];