import { IngredientItem } from "@/services/deepseek";

export type RiskGrade = { color: string; letter: string };

function getRiskGrade(ingredients: IngredientItem[]): RiskGrade {
  const risky = ingredients.filter((i) => i.status === "RISK").length;
  const moderate = ingredients.filter((i) => i.status === "MODERATE").length;

  if (risky >= 2) return { color: "#FF0000", letter: "D" };
  if (risky === 1) return { color: "#FF0000", letter: "C" };
  if (moderate >= 2) return { color: "#FF9900", letter: "B" };
  if (moderate === 1) return { color: "#39FF14", letter: "B" };
  return { color: "#39FF14", letter: "A" };
}

export default getRiskGrade;
