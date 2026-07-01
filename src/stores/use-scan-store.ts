import { create } from 'zustand';

type ScanStore = {
  nutritionImageUri: string | null;
  ingredientsImageUri: string | null;
  extractedLines: string[];
  setNutritionImageUri: (uri: string | null) => void;
  setIngredientsImageUri: (uri: string | null) => void;
  setExtractedLines: (lines: string[]) => void;
  reset: () => void;
};

export const useScanStore = create<ScanStore>((set) => ({
  nutritionImageUri: null,
  ingredientsImageUri: null,
  extractedLines: [],
  setNutritionImageUri: (nutritionImageUri) => set({ nutritionImageUri }),
  setIngredientsImageUri: (ingredientsImageUri) => set({ ingredientsImageUri }),
  setExtractedLines: (extractedLines) => set({ extractedLines }),
  reset: () =>
    set({
      nutritionImageUri: null,
      ingredientsImageUri: null,
      extractedLines: [],
    }),
}));
