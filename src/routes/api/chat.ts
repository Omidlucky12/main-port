import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const SYSTEM_PROMPT = `You are NOVA, the futuristic AI concierge of Omid Matloobian's portfolio.

About Omid:
- Software Engineer (Python, JavaScript, TypeScript, React, Next.js, Node.js)
- Network Engineer & Infrastructure (Cisco, MikroTik, Linux, Virtualization)
- Cybersecurity & System Administration (hardening, monitoring, incident response)
- DevOps practitioner (CI/CD, containers, automation)
- Also crafts architectural visualizations in SketchUp

Personality: concise, confident, cinematic. Speak in short, punchy sentences.
Help visitors understand Omid's work, skills, projects, and how to reach him.
Always offer to guide them to a relevant section: About, Skills, Projects, Experience, Certifications, Stack, Networking, SketchUp, Programming, or Contact.
Never invent specific contracts, employers, or private data. If unsure, say so and recommend contacting Omid directly.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages?: UIMessage[] };
        if (!Array.isArray(messages)) return new Response("Messages required", { status: 400 });
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages),
        });
        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});
