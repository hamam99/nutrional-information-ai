import { FlatList, TouchableOpacity, View } from "react-native";
import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Image } from "expo-image";
import Empty from "@/components/Empty";
import Header from "@/components/Header";
import { useRouter } from "expo-router";
import { useScanStore } from "@/stores/use-scan-store";
import { HistoryEntry, useHistoryStore } from "@/stores/use-history-store";
import getRiskGrade from "@/utilities/getRiskGrade";

// ─── Risk grade ──────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  const d = new Date(iso);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = months[d.getMonth()];
  const day = d.getDate();
  const hours = d.getHours();
  const mins = d.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 || 12;
  return `${month} ${day}, ${h12}:${mins} ${ampm}`;
}

// ─── History card ────────────────────────────────────────────────────────

function HistoryCard({
  item,
  onPress,
}: {
  item: HistoryEntry;
  onPress: () => void;
}) {
  const grade = getRiskGrade(item.analysisResult.ingredients);
  const summaryWords = item.analysisResult.summary?.split(" ") ?? [];

  return (
    <View className="relative mb-6">
      {/* Drop shadow */}
      <View className="absolute top-1 left-1 right-[-4px] bottom-[-4px] bg-black rounded-sm" />

      {/* Card */}
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="flex-row items-center gap-4 bg-white p-4 border-[3px] border-black rounded-sm"
      >
        {/* Thumbnail */}
        <Image
          source={{ uri: item.imageUri }}
          style={{ width: 64, height: 64, borderRadius: 4 }}
          contentFit="cover"
        />

        {/* Text */}
        <View className="flex-1 gap-[2px]">
          <View className="flex-row items-center gap-2 flex-wrap">
            <ThemedText
              className="font-jetBrainsMonoBold text-sm uppercase text-custom_charcoal"
              numberOfLines={3}
            >
              {item.analysisResult.summary ?? ""}
            </ThemedText>
            <ThemedText className="text-black text-base">•</ThemedText>
            <ThemedText className="font-jetBrainsMonoRegular text-xs text-[#848484]">
              {formatDate(item.createdAt)}
            </ThemedText>
          </View>
        </View>

        {/* Grade badge */}
        <View
          className="w-10 h-10 items-center justify-center rounded-sm"
          style={{ backgroundColor: grade.color }}
        >
          <ThemedText
            className="font-archivoBold text-2xl text-center"
            style={{ color: grade.color === "#39FF14" ? "#000" : "#FFF" }}
          >
            {grade.letter}
          </ThemedText>
        </View>
      </TouchableOpacity>
    </View>
  );
}

// ─── History screen ──────────────────────────────────────────────────────

export default function HistoryScreen() {
  const entries = useHistoryStore((s) => s.entries) || [];
  const router = useRouter();
  const setAnalysisResult = useScanStore((s) => s.setAnalysisResult);

  const gotoAnalysis = (item: HistoryEntry) => {
    setAnalysisResult({
      ingredients: item.analysisResult.ingredients,
      summary: item.analysisResult.summary,
      personalized_advice: item.analysisResult.personalized_advice,
    });
    router.navigate("/product-analysis");
  };

  return (
    <Container className="gap-1">
      <View className="gap-4 px-6 pt-4">
        <Header title="HISTORY" />
      </View>
      <FlatList
        data={entries}
        renderItem={({ item }) => (
          <HistoryCard item={item} onPress={() => gotoAnalysis(item)} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 16,
          paddingBottom: 32,
        }}
        ListEmptyComponent={() => (
          <Empty title="No History yet" description="Try to scan new item" />
        )}
      />
    </Container>
  );
}
