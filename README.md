# ✈️ Western Air Experiences

An island-hopping trip planner for **Western Air**, a Bahamian airline. Travellers browse destinations across the Bahamas, then build an itinerary with an AI travel agent that only recommends routes Western Air actually flies.

> Client project built for Western Air. This is a frontend v1 prototype, and development is currently paused.

## Features

- **AI travel agent**: chat with a Claude-powered agent that streams its replies, looks up Western Air's real routes through tool calls, and suggests stops as cards you can add to your trip.
- **Trip planner**: set where, when and who's travelling, build an itinerary stop by stop, and see it on an interactive map.
- **PDF export**: download the finished itinerary.
- **Destination guides**: Nassau, Exuma, Eleuthera, Abaco, Andros, Bimini, Cat Island, Grand Bahama and Fort Lauderdale, backed by curated data on hotels, restaurants and experiences.
- **Curated suggestions**: ready-made trip ideas such as Exuma Sound.

## How the AI agent works

`app/api/chat/route.ts` runs a tool-use loop on the server:

1. It sends the conversation to Claude along with the traveller's current itinerary, page and filters.
2. Claude can call two tools:
   - `find_western_air_route` looks up the airline's actual routes (Nassau is the hub), so the agent never invents flights.
   - `propose_stops` shows suggestion cards. The traveller decides what to add.
3. Tool results go back to the model for up to 6 rounds, and the text streams to the browser as NDJSON.

The system prompt uses prompt caching, and the API key never leaves the server.

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Anthropic SDK · Leaflet + MapTiler · jsPDF · pnpm

## Getting started

```bash
pnpm install
```

Create a `.env.local` file:

```
ANTHROPIC_API_KEY=your-key
NEXT_PUBLIC_MAPTILER_API_KEY=your-key
```

Then run:

```bash
pnpm dev
```

and open http://localhost:3000.

## Project structure

```
app/            routes: destinations, experiences, suggestions, api/chat
lib/agent/      system prompt and tool definitions
lib/data/       destinations, routes, hotels, restaurants, experiences
lib/pdf/        itinerary PDF export
ui/components/  chat panel, map, itinerary, trip planner overlays
```

## Planned

- Live flight availability through Western Air's KIU booking system
