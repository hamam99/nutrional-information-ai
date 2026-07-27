import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ProfileStore = {
  dietaryPrefs: string[];
  healthConditions: string[];
  toggleDietaryPref: (label: string) => void;
  toggleHealthCondition: (label: string) => void;
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      dietaryPrefs: [],
      healthConditions: [],

      toggleDietaryPref: (label) =>
        set((state) => ({
          dietaryPrefs: state.dietaryPrefs.includes(label)
            ? state.dietaryPrefs.filter((p) => p !== label)
            : [...state.dietaryPrefs, label],
        })),

      toggleHealthCondition: (label) =>
        set((state) => ({
          healthConditions: state.healthConditions.includes(label)
            ? state.healthConditions.filter((c) => c !== label)
            : [...state.healthConditions, label],
        })),
    }),
    {
      name: 'nutriscan-profile',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
