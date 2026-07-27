import { ScrollView, View } from "react-native";
import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Image } from "expo-image";
import { useProfileStore } from "@/stores/use-profile-store";
import Header from "@/components/Header";
import Chip from "@/components/ChipGroup";

// ─── Shared chip group ───────────────────────────────────────────────────

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (label: string) => void;
}) {
  return (
    <View className="flex-row flex-wrap gap-3">
      {options.map((label) => {
        const active = selected.includes(label);
        return (
          <Chip
            label={label}
            isActive={active}
            onPress={() => onToggle(label)}
            key={label}
          />
        );
      })}
    </View>
  );
}

// ─── Options ─────────────────────────────────────────────────────────────

const DIETARY_OPTIONS = [
  "VEGAN",
  "VEGETARIAN",
  "PESCATARIAN",
  "KETO",
  "PALEO",
  "GLUTEN-FREE",
  "DAIRY-FREE",
  "LOW SODIUM",
  "LOW SUGAR",
];

const HEALTH_OPTIONS = [
  "DIABETES",
  "NUT ALLERGY",
  "CELIAC",
  "LACTOSE INTOL",
  "HYPERTENSION",
  "HIGH CHOLESTEROL",
];

// ─── Profile screen ──────────────────────────────────────────────────────

export default function ProfileScreen() {
  const dietaryPrefs = useProfileStore((s) => s.dietaryPrefs);
  const healthConditions = useProfileStore((s) => s.healthConditions);
  const toggleDietaryPref = useProfileStore((s) => s.toggleDietaryPref);
  const toggleHealthCondition = useProfileStore((s) => s.toggleHealthCondition);

  return (
    <Container>
      <View className="gap-4 px-6">
        <Header title="YOUR PROFILE" />
      </View>

      <ScrollView
        className="flex-1 px-6 mb-16"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Dietary prefs ─────────────────────────────────────── */}
        <View className="gap-6 mt-16">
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
        <View className="gap-6 mt-16">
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
      </ScrollView>
    </Container>
  );
}
