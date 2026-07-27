import type { IngredientsAnalysis } from '@/services/deepseek';
import { create } from 'zustand';

type ScanStore = {
  nutritionImageUri: string | null;
  extractedText: string;
  analysisResult: IngredientsAnalysis | null;
  dietaryPrefs: string[];
  healthConditions: string[];

  setNutritionImageUri: (uri: string | null) => void;
  setExtractedText: (text: string) => void;
  setAnalysisResult: (result: IngredientsAnalysis | null) => void;
  setDietaryPrefs: (pref: string[]) => void;
  setHealthConditions: (cond: string[]) => void;

  reset: () => void;
};

export const useScanStore = create<ScanStore>((set) => ({
  nutritionImageUri: null,
  extractedText: '',
  analysisResult: null,
  dietaryPrefs: [],
  healthConditions: [],
  setNutritionImageUri: (nutritionImageUri) => set({ nutritionImageUri }),
  setExtractedText: (extractedText) => set({ extractedText }),
  setAnalysisResult: (analysisResult) => set({ analysisResult }),
  setDietaryPrefs: (dietaryPrefs) => set({ dietaryPrefs }),
  setHealthConditions: (healthConditions) => set({ healthConditions }),
  reset: () =>
    set({
      nutritionImageUri: null,
      extractedText: '',
      analysisResult: null,
      dietaryPrefs: [],
      healthConditions: [],
    }),
}));
