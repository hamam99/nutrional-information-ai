import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import clsx from "clsx";
import { Image } from "expo-image";
import { FlatList, ScrollView, View } from "react-native";

type IngredientsBreakdownType = {
  name: string;
  notes: string;
  status: string;
};

const MockIngredientsBreakdown: IngredientsBreakdownType[] = [
  {
    name: "Protein",
    notes: "Primary base",
    status: "SAFE",
  },
  {
    name: "Carbohydrates",
    notes: "Solvent",
    status: "MODERATE",
  },
  {
    name: "Fats 1",
    notes: "Banned in EU as a food additive due to genotoxicity concerns.",
    status: "RISK",
  },
  {
    name: "Carbohydrates 2",
    notes: "Solvent",
    status: "MODERATE",
  },
  {
    name: "Fats 3",
    notes: "Banned in EU as a food additive due to genotoxicity concerns.",
    status: "RISK",
  },
];

const ProductAnalysis = () => {
  return (
    <Container className="px-5 flex-1">
      <View className="gap-4">
        <ThemedText className="font-archivoBold  text-center text-3xl">
          {`PRODUCT ANALYSIS`}
        </ThemedText>
        <View className="w-full h-[2px] bg-black" />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="flex-1 py-6 gap-4">
          <View className="w-full bg-custom_accent h-fit justify-center items-center flex gap-2 p-6">
            <View className="w-fit bg-white p-2 border-b-[2px] border-r-[2px] border-b-black border-r-black transform rotate-2">
              <ThemedText className="font-archivoRegular text-center">
                OVERALL SCORE
              </ThemedText>
            </View>

            <ThemedText
              className="font-archivoBold text-shadow-lg"
              style={{
                textShadowColor: "white",
                textShadowRadius: 5,
                textShadowOffset: { width: 3, height: 3 },
              }}
            >
              <ThemedText className="font-archivoBold text-[84px] text-shadow-lg">
                85
              </ThemedText>
              <ThemedText className="font-archivoBold text-[40px]">
                /100
              </ThemedText>
            </ThemedText>

            <ThemedText className="font-archivoRegular text-[14px] text-left p-2 bg-white/80">
              EXCELLENT CHOICE. Low sugar, fortified with essential vitamins.
            </ThemedText>
          </View>

          <View className="p-6 w-full bg-custom_yellow gap-2">
            <View className="flex flex-row gap-2 items-center">
              <Image
                style={{
                  width: 15,
                  height: 20,
                }}
                source={require("@/assets/images/bulb.png")}
                contentFit="fill"
              />

              <ThemedText className="font-archivoRegular text-2xl">
                PERSONALIZED ADVICE
              </ThemedText>
            </View>
            <ThemedText className="font-archivoRegular text-[14px] text-left p-2 bg-white">
              Based on your profile settings prioritizing dairy alternatives and
              low sugar intake, this product aligns well with your goals.
              However, watch your total daily carbohydrate intake if you consume
              multiple servings.
            </ThemedText>
          </View>

          <View className="bg-white p-6 gap-2">
            <ThemedText className="font-archivoBold text-2xl underline ">
              INGREDIENTS BREAKDOWN
            </ThemedText>
            <FlatList
              scrollEnabled={false}
              data={MockIngredientsBreakdown}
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
                      "w-fit  px-4 h-[20px] bg-custom_accent items-center justify-center ",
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
              contentContainerStyle={{
                gap: 8,
              }}
            />
          </View>
        </View>
      </ScrollView>
    </Container>
  );
};

export default ProductAnalysis;
