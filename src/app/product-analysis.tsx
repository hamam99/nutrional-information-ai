import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import clsx from "clsx";
import { FlatList, ScrollView, View } from "react-native";
import { Image } from "expo-image";
import { useScanStore } from "@/stores/use-scan-store";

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
  const { nutritionImageUri } = useScanStore((state) => state);

  return (
    <ScrollView>
      <Container className="px-5 flex-1">
        <View className="gap-4 mt-4">
          <ThemedText className="font-archivoBold text-center text-3xl">
            INGREDIENT ANALYSIS
          </ThemedText>
          <View className="w-full h-[2px] bg-black" />
        </View>

        {/* ── Summary ──────────────────────────────────────────────── */}

        {nutritionImageUri ? (
          <View className="p-4 mt-4 border border-gray-300 rounded-md items-center">
            <Image
              source={{
                uri: nutritionImageUri,
              }}
              className="w-auto h-auto"
              contentFit="cover"
              style={{
                width: 250,
                height: 250,
              }}
            />
          </View>
        ) : null}

        {summary ? (
          <View className="p-4 mt-4 border border-gray-300 rounded-md">
            <ThemedText className="font-archivoRegular text-[14px]">
              {summary}
            </ThemedText>
          </View>
        ) : null}

        {/* ── Personalized advice ──────────────────────────────────── */}
        {personalized_advice ? (
          <View className="p-4 mt-4 border border-gray-300 rounded-md gap-2">
            <View className="flex flex-row gap-2 items-center">
              <Image
                style={{ width: 15, height: 20 }}
                source={require("@/assets/images/bulb.png")}
                contentFit="fill"
              />
              <ThemedText className="font-archivoRegular text-xl">
                PERSONALIZED ADVICE
              </ThemedText>
            </View>
            <ThemedText className="font-archivoRegular text-[14px] text-left p-2 bg-white">
              {personalized_advice}
            </ThemedText>
          </View>
        ) : null}

        {/* ── Ingredients breakdown ────────────────────────────────── */}
        <View className="bg-white p-6 gap-2 mt-4 border border-gray-300 rounded-md">
          <ThemedText className="font-archivoBold text-2xl underline">
            INGREDIENTS BREAKDOWN
          </ThemedText>
          <FlatList
            scrollEnabled={false}
            data={ingredients}
            renderItem={({ item }) => (
              <View className="flex flex-row gap-3 items-center">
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
        </View>
      </Container>
    </ScrollView>
  );
};

export default ProductAnalysis;
