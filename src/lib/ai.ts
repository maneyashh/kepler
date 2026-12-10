import { z } from "zod";

export type AIMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type GenerateOptions = {
  system: string;
  prompt: string;
  history?: AIMessage[];
  temperature?: number;
  maxTokens?: number;
};

function groqKeys() {
  return [
    process.env.GROQ_API_KEY,
    process.env.GROQ_API_KEY_2,
    process.env.GROQ_API_KEY_3,
    process.env.GROQ_API_KEY_4,
    process.env.GROQ_API_KEY_5,
    process.env.GROQ_API_KEY_6,
  ].filter((key): key is string => Boolean(key));
}

function extractJSON(text: string): string {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) return cleaned.slice(start, end + 1);
  return cleaned;
}

const GROQ_TIMEOUT_MS = 9_000;
const GROQ_TOTAL_BUDGET_MS = 16_000;
const GEMINI_TIMEOUT_MS = 10_000;

async function callGroq(options: GenerateOptions): Promise<string> {
  const keys = groqKeys();
  if (!keys.length) throw new Error("No Groq key configured.");
  const messages: AIMessage[] = [
    { role: "system", content: options.system },
    ...(options.history ?? []),
    { role: "user", content: options.prompt },
  ];
  let lastError: unknown;
  const deadline = Date.now() + GROQ_TOTAL_BUDGET_MS;
  for (const key of keys) {
    const remaining = deadline - Date.now();
    if (remaining < 1_200) break;
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages,
          temperature: options.temperature ?? 0.6,
          max_tokens: options.maxTokens ?? 900,
          response_format: { type: "json_object" },
        }),
        signal: AbortSignal.timeout(Math.min(GROQ_TIMEOUT_MS, remaining)),
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`Groq ${response.status}: ${detail.slice(0, 240)}`);
      }
      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content;
      if (!text) throw new Error("Groq returned an empty response.");
      return text;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Groq request failed.");
}

async function callGemini(options: GenerateOptions): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("No Gemini key configured.");
  const contents = [
    ...(options.history ?? []).map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    })),
    { role: "user", parts: [{ text: options.prompt }] },
  ];

  const models = [
    process.env.GEMINI_MODEL,
    "gemini-flash-latest",
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
  ].filter((model, index, list): model is string => Boolean(model) && list.indexOf(model) === index);

  let lastError: unknown;
  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: options.system }] },
            contents,
            generationConfig: {
              temperature: options.temperature ?? 0.6,
              maxOutputTokens: options.maxTokens ?? 900,
              responseMimeType: "application/json",
              thinkingConfig: { thinkingBudget: 0 },
            },
          }),
          signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
        },
      );
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`Gemini ${model} ${response.status}: ${detail.slice(0, 240)}`);
      }
      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("");
      if (!text) throw new Error(`Gemini ${model} returned an empty response.`);
      return text;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Gemini request failed.");
}

export async function generateJSON<T>(
  options: GenerateOptions,
  schema: z.ZodType<T>,
): Promise<T> {
  let lastError: unknown;
  for (const provider of [callGroq, callGemini]) {
    try {
      const raw = await provider(options);
      const parsed = JSON.parse(extractJSON(raw));
      return schema.parse(parsed);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("AI generation failed.");
}

export function aiAvailable() {
  return Boolean(
    process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY,
  );
}
