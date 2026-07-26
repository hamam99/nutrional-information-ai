import type { IngredientsAnalysis } from '@/services/deepseek';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type HistoryEntry = {
  id: string;
  imageUri: string;
  analysisResult: IngredientsAnalysis;
  createdAt: string; // ISO string
};

type HistoryStore = {
  entries: HistoryEntry[];
  addEntry: (imageUri: string, analysisResult: IngredientsAnalysis) => void;
  removeEntry: (id: string) => void;
  clearAll: () => void;
};

function generateId(): string {
  // timestamp base36 + random suffix for uniqueness
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useHistoryStore = create<HistoryStore>()(
  persist(
    (set) => ({
      entries: [],

      addEntry: (imageUri, analysisResult) =>
        set((state) => ({
          entries: [
            {
              id: generateId(),
              imageUri,
              analysisResult,
              createdAt: new Date().toISOString(),
            },
            ...state.entries,
          ],
        })),

      removeEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      clearAll: () => set({ entries: [] }),
    }),
    {
      name: 'nutriscan-history',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
