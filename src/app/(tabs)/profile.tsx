import { ScrollView, TouchableOpacity, View } from "react-native";
import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Image } from "expo-image";
import {
  DietaryPref,
  HealthConditionKey,
  useProfileStore,
} from "@/stores/use-profile-store";
import Header from "@/components/Header";
import ThemeButton from "@/components/ThemeButton";

// ─── Shared chip group ───────────────────────────────────────────────────

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: { key: string; label: string }[];
  selected: string[];
  onToggle: (key: any) => void;
}) {
  return (
    <View className="flex-row flex-wrap gap-3">
      {options.map(({ key, label }) => {
        const active = selected.includes(key);
        return (
          <TouchableOpacity
            key={key}
            onPress={() => onToggle(key)}
            className={`px-2 py-2 border-[3px] border-black ${
              active ? "bg-custom_accent" : "bg-white"
            }`}
            style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }}
          >
            <ThemedText className="font-jetBrainsMonoBold text-sm uppercase text-center">
              {label}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Options ─────────────────────────────────────────────────────────────

const DIETARY_OPTIONS: { key: DietaryPref; label: string }[] = [
  { key: "vegan", label: "VEGAN" },
  { key: "vegetarian", label: "VEGETARIAN" },
  { key: "pescatarian", label: "PESCATARIAN" },
  { key: "keto", label: "KETO" },
  { key: "paleo", label: "PALEO" },
  { key: "gluten-free", label: "GLUTEN-FREE" },
  { key: "dairy-free", label: "DAIRY-FREE" },
  { key: "low-sodium", label: "LOW SODIUM" },
  { key: "low-sugar", label: "LOW SUGAR" },
];

const HEALTH_OPTIONS: { key: HealthConditionKey; label: string }[] = [
  { key: "diabetes", label: "DIABETES" },
  { key: "nut_allergy", label: "NUT ALLERGY" },
  { key: "celiac", label: "CELIAC" },
  { key: "lactose_intolerance", label: "LACTOSE INTOL." },
  { key: "hypertension", label: "HYPERTENSION" },
  { key: "high_cholesterol", label: "HIGH CHOLESTEROL" },
];

// ─── Profile screen ──────────────────────────────────────────────────────

export default function ProfileScreen() {
  const dietaryPrefs = useProfileStore((s) => s.dietaryPrefs);
  const healthConditions = useProfileStore((s) => s.healthConditions);
  const toggleDietaryPref = useProfileStore((s) => s.toggleDietaryPref);
  const toggleHealthCondition = useProfileStore((s) => s.toggleHealthCondition);

  return (
    <Container className="bg-[#F9F9F9]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 40,
          paddingBottom: 64,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Title ─────────────────────────────────────────────── */}
        <View className="gap-4 mb-16">
          <Header title="YOUR PROFILE" />
        </View>

        {/* ── Dietary prefs ─────────────────────────────────────── */}
        <View className="gap-6 mb-16">
          <View className="flex-row items-center gap-2 pb-2 border-b-[3px] border-black">
            <Image
              source={require("@/assets/images/icon-dietary.svg")}
              style={{ width: 20, height: 27 }}
              contentFit="contain"
            />
            <ThemedText className="font-archivoBold text-2xl uppercase">
              DIETARY PREFS
            </ThemedText>
          </View>
          <ChipGroup
            options={DIETARY_OPTIONS}
            selected={dietaryPrefs}
            onToggle={toggleDietaryPref}
          />
        </View>

        {/* ── Health conditions ─────────────────────────────────── */}
        <View className="gap-6 mb-16">
          <View className="flex-row items-center gap-2 pb-2 border-b-[3px] border-black">
            <Image
              source={require("@/assets/images/icon-health.svg")}
              style={{ width: 27, height: 27 }}
              contentFit="contain"
            />
            <ThemedText className="font-archivoBold text-2xl uppercase">
              HEALTH CONDITIONS
            </ThemedText>
          </View>
          <ChipGroup
            options={HEALTH_OPTIONS}
            selected={healthConditions}
            onToggle={toggleHealthCondition}
          />
        </View>

        {/* ── Save button ───────────────────────────────────────── */}

        <ThemeButton
          label="SAVE PROFILE"
          leftIcon={
            <Image
              source={require("@/assets/images/icon-save.svg")}
              style={{ width: 24, height: 24 }}
              contentFit="contain"
            />
          }
        />
      </ScrollView>
    </Container>
  );
}
