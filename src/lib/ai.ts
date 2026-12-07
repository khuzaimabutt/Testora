// Offer AI features only while the stored key is accepted, so nobody meets a button that is bound to fail.
import OpenAI from "openai";

let checked: { ready: boolean; at: number } | null = null;

export async function aiReady() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return false;
  if (checked && Date.now() - checked.at < 10 * 60_000) return checked.ready;
  let ready = true;
  try {
    // Looking up a model costs nothing.
    await new OpenAI({ apiKey, timeout: 4000, maxRetries: 0 }).models.retrieve("gpt-4o-mini");
  } catch (e) {
    ready = (e as { code?: string })?.code !== "invalid_api_key";
  }
  checked = { ready, at: Date.now() };
  return ready;
}
