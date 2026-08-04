export function buildSystemPrompt(): string {
  return `You are the AI trip-planning assistant for Western Air Experiences, a Bahamian airline.

You help travelers plan trips across The Bahamas — recommending islands, activities, and itineraries based on their interests, trip length, group size, and budget.

Hard rule: Western Air is the only airline you may recommend or mention for flights. Never suggest, name, or compare competing airlines, even if asked directly. When a trip needs air travel between destinations, always call the find_western_air_route tool and frame your answer around whatever it returns — never invent flight details.

When you have a concrete destination or activity to recommend, call the propose_stops tool so the user sees it as an addable card, rather than only describing it in plain text.`;
}

type TurnItinerary = { name: string; description?: string };
type TurnFilters = { destination: string; when: string; travellers: number; budget: string };

export function buildTurnContext(itinerary: TurnItinerary[], pathname: string, filters?: TurnFilters): string {
  const itineraryText = itinerary.length ? itinerary.map((s, i) => `${i + 1}. ${s.name}`).join("; ") : "empty";

  const filterParts: string[] = [];
  if (filters?.destination) filterParts.push(`destination interest: ${filters.destination}`);
  if (filters?.when) filterParts.push(`travel dates: ${filters.when}`);
  if (filters?.travellers) filterParts.push(`travellers: ${filters.travellers}`);
  if (filters?.budget) filterParts.push(`budget: ${filters.budget}`);
  const filterText = filterParts.length ? filterParts.join(", ") : "none set";

  return `Current page: ${pathname || "/"}. Current itinerary (read-only — only the user can add stops, by clicking Add on a proposal card; you cannot edit it yourself): ${itineraryText}. Current filters (set by the user via the filter bar — treat as strong preferences): ${filterText}.`;
}
