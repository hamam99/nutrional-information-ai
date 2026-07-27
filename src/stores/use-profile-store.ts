import { create } from 'zustand';

export type DietaryPref = 'vegan' | 'keto' | 'paleo' | 'gluten-free' | 'pescatarian';

export type HealthCondition = {
  key: string;
  label: string;
  subtitle: string;
  enabled: boolean;
};

const DEFAULT_CONDITIONS: HealthCondition[] = [
  { key: 'diabetes', label: 'Diabetes', subtitle: 'STRICT SUGAR MONITORING', enabled: false },
  { key: 'nut_allergy', label: 'Nut Allergy', subtitle: 'SEVERE RISK FLAGGING', enabled: false },
  { key: 'hypertension', label: 'Hypertension', subtitle: 'SODIUM TRACKING OFF', enabled: false },
];

type ProfileStore = {
  dietaryPrefs: DietaryPref[];
  healthConditions: HealthCondition[];
  toggleDietaryPref: (pref: DietaryPref) => void;
  toggleHealthCondition: (key: string) => void;
};

export const useProfileStore = create<ProfileStore>((set) => ({
  dietaryPrefs: [],
  healthConditions: DEFAULT_CONDITIONS,

  toggleDietaryPref: (pref) =>
    set((state) => {
      const has = state.dietaryPrefs.includes(pref);
      return {
        dietaryPrefs: has
          ? state.dietaryPrefs.filter((p) => p !== pref)
          : [...state.dietaryPrefs, pref],
      };
    }),

  toggleHealthCondition: (key) =>
    set((state) => ({
      healthConditions: state.healthConditions.map((c) =>
        c.key === key ? { ...c, enabled: !c.enabled } : c,
      ),
    })),
}));
