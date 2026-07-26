import type { IngredientsAnalysis } from '@/services/deepseek';
import { create } from 'zustand';

type ScanStore = {
  nutritionImageUri: string | null;
  extractedText: string;
  analysisResult: IngredientsAnalysis | null;
  setNutritionImageUri: (uri: string | null) => void;
  setExtractedText: (text: string) => void;
  setAnalysisResult: (result: IngredientsAnalysis | null) => void;
  reset: () => void;
};

export const useScanStore = create<ScanStore>((set) => ({
  nutritionImageUri: null,
  extractedText: '',
  analysisResult: null,
  setNutritionImageUri: (nutritionImageUri) => set({ nutritionImageUri }),
  setExtractedText: (extractedText) => set({ extractedText }),
  setAnalysisResult: (analysisResult) => set({ analysisResult }),
  reset: () =>
    set({
      nutritionImageUri: null,
      extractedText: '',
      analysisResult: null,
    }),
}));
