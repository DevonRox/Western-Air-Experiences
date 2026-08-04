import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, buildTurnContext } from "../../../lib/agent/system-prompt";
import { tools, findWesternAirRoute } from "../../../lib/agent/tools";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from process.env

const MAX_ITERATIONS = 6;

type IncomingMessage = { role: "user" | "assistant"; content: string };
type IncomingStop = { name: string; description?: string };

type IncomingFilters = { destination: string; when: string; travellers: number; budget: string };

export async function POST(request: Request) {
  const { messages, itinerary, pathname, filters } = (await request.json()) as {
    messages: IncomingMessage[];
    itinerary?: IncomingStop[];
    pathname?: string;
    filters?: IncomingFilters;
  };

  const conversation: Anthropic.MessageParam[] = [
    ...messages,
    { role: "system", content: buildTurnContext(itinerary ?? [], pathname ?? "/", filters) },
  ];

  const encoder = new TextEncoder();

  const readable = new ReadableStream({
    async start(controller) {
      function send(event: Record<string, unknown>) {
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      }

      try {
        for (let iteration = 0; iteration < MAX_ITERATIONS; iteration++) {
          const stream = client.messages.stream({
            model: "claude-opus-5",
            max_tokens: 4096,
            system: [{ type: "text", text: buildSystemPrompt(), cache_control: { type: "ephemeral" } }],
            tools,
            messages: conversation,
          });

          stream.on("text", (text) => send({ type: "text", text }));

          const message = await stream.finalMessage();
          conversation.push({ role: "assistant", content: message.content });

          if (message.stop_reason !== "tool_use") break;

          const toolResults: Anthropic.ToolResultBlockParam[] = [];

          for (const block of message.content) {
            if (block.type !== "tool_use") continue;

            if (block.name === "find_western_air_route") {
              const result = findWesternAirRoute(block.input as { origin: string; destination: string });
              toolResults.push({ type: "tool_result", tool_use_id: block.id, content: result });
            } else if (block.name === "propose_stops") {
              const input = block.input as { stops: IncomingStop[] };
              send({ type: "proposal", stops: input.stops });
              toolResults.push({ type: "tool_result", tool_use_id: block.id, content: "Shown to the user." });
            } else {
              toolResults.push({
                type: "tool_result",
                tool_use_id: block.id,
                content: "Unknown tool.",
                is_error: true,
              });
            }
          }

          conversation.push({ role: "user", content: toolResults });
        }
      } catch (err) {
        send({ type: "error", message: err instanceof Error ? err.message : "Unknown error" });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
