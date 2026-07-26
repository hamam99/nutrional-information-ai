import { env } from "@/constants/env";

const DEEPSEEK_BASE_URL = "https://api.deepseek.com/v1";

async function callApi(
  messages: { role: string; content: string }[],
  temperature: number,
  maxTokens: number,
): Promise<string> {
  const apiKey = env.DEEPSEEK_API_KEY;

  if (!apiKey) {
    throw new Error("DEEPSEEK_API_KEY is not set in .env");
  }

  const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: false,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`DeepSeek API error (${response.status}): ${error}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content ?? "";
}

// ─── Ingredient analysis ─────────────────────────────────────────────────

export type IngredientItem = {
  name: string;
  notes: string;
  status: "SAFE" | "MODERATE" | "RISK";
};

export type IngredientsAnalysis = {
  ingredients: IngredientItem[];
  summary: string;
  personalized_advice?: string;
};

export class NotFoodError extends Error {
  reason: string;
  constructor(reason: string) {
    super(reason);
    this.name = "NotFoodError";
    this.reason = reason;
  }
}

export async function analyzeIngredients(
  ingredientsText: string,
  healthCondition?: string[],
): Promise<IngredientsAnalysis> {
  const healthNote = healthCondition?.length
    ? ` User health: ${healthCondition.join(", ")}.`
    : "";

  const systemPrompt =
    `Analyze this OCR-extracted text. If NOT a food label, return {"error":"NOT_FOOD","reason":"..."}.` +
    ` Otherwise return: {"ingredients":[{"name":"...","notes":"...","status":"SAFE|MODERATE|RISK"}],"summary":"...","personalized_advice":"..."}.` +
    ` SAFE=harmless, MODERATE=watch intake, RISK=controversial/banned.${healthNote}`;

  const raw = await callApi(
    [
      { role: "system", content: systemPrompt },
      { role: "user", content: ingredientsText.slice(0, 1000) },
    ],
    0,    // temperature 0 = deterministic, fastest
    500,  // max 500 tokens, enough for ~10 ingredients
  );

  const json = raw.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(json);

  if (parsed.error === "NOT_FOOD") {
    throw new NotFoodError(parsed.reason ?? "Not a food label.");
  }

  return parsed as IngredientsAnalysis;
}
