import { StyleSheet, View } from "react-native";

// import Container from "@/components/Container";
import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";

export default function ScannerScreen() {
  return (
    <Container>
      <View className="gap-4">
        <ThemedText className="font-archivoBold  text-center text-3xl">
          {`SCAN TO\nUNDERSTAND`}
        </ThemedText>
        <View className="w-full h-[2px] bg-black" />
        <ThemedText className="font-archivoRegular text-custom_charcoal text-xs text-center">
          ALIGN BARCODE OR INGREDIENT LABEL WITHIN FRAME
        </ThemedText>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    // paddingHorizontal: Spacing.four,
    // alignItems: "center",
    // gap: Spacing.three,
    // paddingBottom: BottomTabInset + Spacing.three,
    // maxWidth: MaxContentWidth,
    // justifyContent: "center",
    alignContent: "center",
    padding: 24,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
