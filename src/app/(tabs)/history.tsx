import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HistoryEntry, useHistoryStore } from "@/stores/use-history-store";
import { Image } from "expo-image";
import Container from "@/components/Container";
import Empty from "@/components/Empty";
import Header from "@/components/Header";
import { useRouter } from "expo-router";
import { useScanStore } from "@/stores/use-scan-store";

const HistoryScreen = () => {
  const entries = useHistoryStore((state) => state.entries) || [];
  const router = useRouter();
  const setAnalysisResult = useScanStore().setAnalysisResult;

  const gotoAnalysis = (item: HistoryEntry) => {
    setAnalysisResult({
      ingredients: item.analysisResult.ingredients,
      summary: item.analysisResult.summary,
      personalized_advice: item.analysisResult.personalized_advice,
    });

    router.navigate("/product-analysis");
  };
  const renderItem = ({ item }: { item: HistoryEntry }) => (
    <TouchableOpacity
      className="w-full py-2 flex-row gap-2 "
      style={{
        width: "100%",
      }}
      onPress={() => gotoAnalysis(item)}
    >
      <Image
        source={{ uri: item.imageUri }}
        style={{
          width: 70,
          height: 70,
          borderRadius: 8,
        }}
      />
      <ThemedText numberOfLines={4} className=" flex-1">
        {item.analysisResult.summary.slice(0, 1000)}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <Container className="gap-1">
      <View className="gap-4 px-6">
        <Header title="HISTORY" />
      </View>
      <FlatList
        data={entries}
        renderItem={renderItem}
        keyExtractor={(item) => item?.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Spacing.four }}
        ListEmptyComponent={() => (
          <Empty title="No History yet" description="Try to scan new item" />
        )}
        style={{
          marginTop: 8,
        }}
      />
    </Container>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
});
