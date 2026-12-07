import OpenAI from "openai";
import { OpenAIStream, StreamingTextResponse } from "ai";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { consumeDemoAiUse } from "@/lib/demo";

// Node runtime (not edge) so the daily AI limit can use the database.
export const runtime = "nodejs";

const SYSTEM = "You help a student understand questions from a test they have just sat. Keep answers short. Stick to study help.";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return new NextResponse("Sign in to use the study helper.", { status: 401 });
  if (!process.env.OPENAI_API_KEY) return new NextResponse("The study helper is not set up.", { status: 503 });

  const body = await req.json().catch(() => null);
  // Only the conversation itself is taken from the browser, and only the recent part of it.
  const history = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m: { role?: string }) => m?.role === "user" || m?.role === "assistant")
    .slice(-10)
    .map((m: { role: "user" | "assistant"; content?: unknown }) => ({ role: m.role, content: String(m.content ?? "").slice(0, 2000) }));
  if (!history.length) return new NextResponse("Ask a question first.", { status: 400 });
  if (!(await consumeDemoAiUse(userId))) {
    return new NextResponse("You have used today's AI requests. They reset tomorrow.", { status: 429 });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      max_tokens: 500,
      messages: [{ role: "system", content: SYSTEM }, ...history],
    });
    return new StreamingTextResponse(OpenAIStream(response));
  } catch (error) {
    console.error("Study helper request failed");
    return new NextResponse("The study helper did not answer.", { status: 502 });
  }
}
