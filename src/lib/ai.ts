// Offer AI features only while the stored key is accepted, so nobody meets a button that is bound to fail.
import OpenAI from "openai";

// Works with any OpenAI-compatible service: set AI_API_KEY, AI_BASE_URL and AI_MODEL,
// or only OPENAI_API_KEY to use OpenAI itself.
export const AI_KEY = process.env.AI_API_KEY || process.env.OPENAI_API_KEY || "";
export const AI_MODEL = process.env.AI_MODEL || "gpt-4o-mini";
export const aiClient = (timeout: number) =>
  new OpenAI({ apiKey: AI_KEY, baseURL: process.env.AI_BASE_URL || undefined, timeout, maxRetries: 0 });

let checked: { ready: boolean; at: number } | null = null;

export async function aiReady() {
  if (!AI_KEY) return false;
  if (checked && Date.now() - checked.at < 10 * 60_000) return checked.ready;
  let ready = true;
  try {
    // Looking up a model costs nothing.
    await aiClient(4000).models.retrieve(AI_MODEL);
  } catch (e) {
    ready = (e as { code?: string })?.code !== "invalid_api_key";
  }
  checked = { ready, at: Date.now() };
  return ready;
}
