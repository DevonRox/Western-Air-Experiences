import type Anthropic from "@anthropic-ai/sdk";
import { routes } from "../data/routes";

export const tools: Anthropic.Tool[] = [
  {
    name: "find_western_air_route",
    description:
      "Look up Western Air's flight route between two Bahamian destinations. This is the ONLY source of flight information available — there is no data on any other airline. Always call this before describing how to travel between two places.",
    input_schema: {
      type: "object",
      properties: {
        origin: { type: "string", description: "Departure destination name, e.g. 'Nassau'" },
        destination: { type: "string", description: "Arrival destination name, e.g. 'Exuma'" },
      },
      required: ["origin", "destination"],
    },
  },
  {
    name: "propose_stops",
    description:
      "Suggest one or more destinations or activities for the user to consider adding to their itinerary. This displays proposal cards with an Add button to the user — it does not modify their itinerary directly, the user has to click Add themselves. Use this whenever you have a concrete recommendation, rather than only describing it in text.",
    input_schema: {
      type: "object",
      properties: {
        stops: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              description: { type: "string" },
            },
            required: ["name"],
          },
        },
      },
      required: ["stops"],
    },
  },
];

export function findWesternAirRoute(input: { origin: string; destination: string }): string {
  const origin = input.origin?.toLowerCase() ?? "";
  const destination = input.destination?.toLowerCase() ?? "";

  const match =
    routes.find((r) => r.origin.toLowerCase() === origin && r.destination.toLowerCase() === destination) ??
    routes.find((r) => r.origin.toLowerCase() === destination && r.destination.toLowerCase() === origin);

  if (!match) {
    return JSON.stringify({
      found: false,
      message: `Western Air does not currently have a direct route between ${input.origin} and ${input.destination}. Nassau is Western Air's hub — suggest routing through Nassau if a connection exists.`,
    });
  }

  return JSON.stringify({ found: true, ...match });
}
