import type { IngredientsAnalysis } from '@/services/deepseek';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type HistoryEntry = {
  id: string;
  createdAt: string; // ISO string
  imageUri: string;
  analysisResult: IngredientsAnalysis;
  dietaryPrefs: string[];
  healthConditions: string[];
};

type HistoryStore = {
  entries: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, 'id' | 'createdAt'>) => void;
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

      addEntry: (entry) =>
        set((state) => ({
          entries: [
            {
              ...entry,
              id: generateId(),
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
