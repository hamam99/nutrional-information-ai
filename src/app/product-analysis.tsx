import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import clsx from "clsx";
import { FlatList, ScrollView, View } from "react-native";
import { Image } from "expo-image";
import { useScanStore } from "@/stores/use-scan-store";
import Header from "@/components/Header";
import NeoCard from "@/components/NeoCard";
import getRiskGrade from "@/utilities/getRiskGrade";

const ProductAnalysis = () => {
  const analysisResult = useScanStore((s) => s.analysisResult);

  if (!analysisResult) {
    return (
      <Container className="px-5 flex-1 justify-center items-center gap-4">
        <ThemedText className="font-archivoBold text-xl">
          No Analysis Yet
        </ThemedText>
        <ThemedText className="font-archivoRegular text-sm text-center text-custom_charcoal">
          Scan a product label from the Scanner tab to see your analysis.
        </ThemedText>
      </Container>
    );
  }

  const { ingredients, summary, personalized_advice } = analysisResult;
  const nutritionImageUri = useScanStore((s) => s.nutritionImageUri);

  const grade = getRiskGrade(analysisResult.ingredients);

  return (
    <Container className="px-5 flex-1">
      <View className="gap-4 mt-4 mb-4">
        <Header title="INGREDIENT ANALYSIS" withBack />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="items-center justify-center">
          <View
            className="w-[80px] h-[80px] items-center justify-center rounded-lg"
            style={{ backgroundColor: grade.color }}
          >
            <ThemedText
              className="font-archivoBold text-[60px] text-center"
              style={{ color: grade.color === "#39FF14" ? "#000" : "#FFF" }}
            >
              {grade.letter}
            </ThemedText>
          </View>
        </View>

        {/* ── Product image ───────────────────────────────────────── */}
        {nutritionImageUri ? (
          <NeoCard className="items-center">
            <Image
              source={{ uri: nutritionImageUri }}
              style={{ width: 250, height: 250 }}
              contentFit="cover"
            />
          </NeoCard>
        ) : null}

        {/* ── Summary ─────────────────────────────────────────────── */}
        {summary ? (
          <NeoCard>
            <ThemedText className="font-archivoRegular text-xl">
              SUMMARY
            </ThemedText>

            <ThemedText className="font-archivoRegular text-[14px]">
              {summary}
            </ThemedText>
          </NeoCard>
        ) : null}

        {/* ── Personalized advice ─────────────────────────────────── */}
        {personalized_advice ? (
          <NeoCard>
            <View className="flex-row gap-2 items-center mb-2">
              <Image
                style={{ width: 15, height: 20 }}
                source={require("@/assets/images/bulb.png")}
                contentFit="fill"
              />
              <ThemedText className="font-archivoRegular text-xl">
                PERSONALIZED ADVICE
              </ThemedText>
            </View>
            <ThemedText className="font-archivoRegular text-[14px]">
              {personalized_advice}
            </ThemedText>
          </NeoCard>
        ) : null}

        {/* ── Ingredients breakdown ───────────────────────────────── */}
        <NeoCard>
          <ThemedText className="font-archivoBold text-2xl underline mb-4">
            INGREDIENTS BREAKDOWN
          </ThemedText>
          <FlatList
            scrollEnabled={false}
            data={ingredients}
            renderItem={({ item }) => (
              <View className="flex-row gap-3 items-center">
                <View className="flex-1">
                  <ThemedText className="font-archivoBold text-[14px] text-left">
                    {item.name}
                  </ThemedText>
                  <ThemedText className="font-archivoRegular text-[12px] text-left">
                    {item.notes}
                  </ThemedText>
                </View>

                <View
                  className={clsx(
                    "w-fit px-4 h-[20px] bg-custom_accent items-center justify-center",
                    item.status === "MODERATE" && "bg-custom_brown",
                    item.status === "RISK" && "bg-custom_danger",
                  )}
                >
                  <ThemedText
                    className={clsx(
                      "font-archivoBold text-[12px] text-center",
                      item.status === "RISK" && "text-white",
                    )}
                  >
                    {item.status}
                  </ThemedText>
                </View>
              </View>
            )}
            keyExtractor={(item) => item.name}
            contentContainerStyle={{ gap: 8 }}
          />
        </NeoCard>
      </ScrollView>
    </Container>
  );
};

export default ProductAnalysis;
