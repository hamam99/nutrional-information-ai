import { StyleSheet, View } from "react-native";

import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";

import ThemeButton from "@/components/ThemeButton";
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  PermissionStatus,
  requestCameraPermissionsAsync,
  requestMediaLibraryPermissionsAsync,
} from "expo-image-picker";
import { extractTextFromImage, isSupported } from "expo-text-extractor";
import { useState } from "react";
import { useScanStore } from "@/stores/use-scan-store";
import { analyzeIngredients, NotFoodError } from "@/services/deepseek";
import { useRouter } from "expo-router";

export default function ScannerScreen() {
  const [statusMessage, setStatusMessage] = useState("");
  const router = useRouter();
  const { setExtractedText, setAnalysisResult, reset, setNutritionImageUri } =
    useScanStore();

  const onPickGallery = async () => {
    try {
      const cameraPermissionResult =
        await requestMediaLibraryPermissionsAsync();
      if (cameraPermissionResult.status !== PermissionStatus.GRANTED) {
        return;
      }

      const result = await launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: false,
      });

      if (!result.canceled) {
        const path = result.assets?.at(0)?.uri;
        await processImage(path);

        if (path) setNutritionImageUri(path);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onTakePicture = async () => {
    try {
      const cameraPermissionResult = await requestCameraPermissionsAsync();
      if (cameraPermissionResult.status !== PermissionStatus.GRANTED) {
        return;
      }
      const result = await launchCameraAsync({ mediaTypes: ["images"] });
      if (!result.canceled) {
        const path = result.assets?.at(0)?.uri;
        await processImage(path);
        if (path) setNutritionImageUri(path);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const processImage = async (path?: string) => {
    if (!path) return;
    if (!isSupported) {
      setStatusMessage("Text extraction is not supported on this device.");
      return;
    }

    try {
      reset();
      setStatusMessage("Extracting text...");
      const extractedTexts = await extractTextFromImage(path);
      const text = extractedTexts.join("\n");

      if (!text.trim()) {
        setStatusMessage("No text found in the image. Try a clearer photo.");
        return;
      }

      setExtractedText(text);

      setStatusMessage("Analyzing ingredients...");
      const analysis = await analyzeIngredients(text);
      setAnalysisResult(analysis);
      console.log("analysis", analysis);

      router.navigate("/product-analysis");
    } catch (error) {
      console.log("processImage error", error);

      if (error instanceof NotFoodError) {
        setStatusMessage(`Not a food label. ${error.reason}`);
      } else {
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again.",
        );
      }
    }
  };

  return (
    <Container className="px-5 flex-1">
      <View className="gap-4">
        <ThemedText className="font-archivoBold  text-center text-3xl">
          {`SCAN TO\nUNDERSTAND`}
        </ThemedText>
        <View className="w-full h-[2px] bg-black" />
        <ThemedText className="font-archivoRegular text-custom_charcoal text-xs text-center">
          ALIGN BARCODE OR INGREDIENT LABEL WITHIN FRAME
        </ThemedText>
      </View>

      <View className="gap-10 flex-1 justify-center">
        <ThemeButton
          onPress={onTakePicture}
          label="Open Camera"
          classNameContainer="bg-custom_accent"
        />

        <ThemeButton
          onPress={onPickGallery}
          label="Open Gallery"
          classNameContainer="bg-white "
        />

        {statusMessage ? (
          <ThemedText className="font-archivoRegular text-sm text-center text-custom_charcoal mt-4">
            {statusMessage}
          </ThemedText>
        ) : null}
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
