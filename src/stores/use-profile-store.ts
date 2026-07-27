import { create } from 'zustand';

export type DietaryPref =
  | 'vegan'
  | 'vegetarian'
  | 'pescatarian'
  | 'keto'
  | 'paleo'
  | 'gluten-free'
  | 'dairy-free'
  | 'low-sodium'
  | 'low-sugar';

export type HealthConditionKey = 'diabetes' | 'nut_allergy' | 'hypertension' | 'celiac' | 'lactose_intolerance' | 'high_cholesterol';

type ProfileStore = {
  dietaryPrefs: DietaryPref[];
  healthConditions: HealthConditionKey[];
  toggleDietaryPref: (pref: DietaryPref) => void;
  toggleHealthCondition: (key: HealthConditionKey) => void;
};

export const useProfileStore = create<ProfileStore>((set) => ({
  dietaryPrefs: [],
  healthConditions: [],

  toggleDietaryPref: (pref) =>
    set((state) => ({
      dietaryPrefs: state.dietaryPrefs.includes(pref)
        ? state.dietaryPrefs.filter((p) => p !== pref)
        : [...state.dietaryPrefs, pref],
    })),

  toggleHealthCondition: (key) =>
    set((state) => ({
      healthConditions: state.healthConditions.includes(key)
        ? state.healthConditions.filter((c) => c !== key)
        : [...state.healthConditions, key],
    })),
}));
