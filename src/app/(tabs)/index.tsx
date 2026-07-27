import { StyleSheet, ToastAndroid, View } from "react-native";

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
import { useHistoryStore } from "@/stores/use-history-store";
import { analyzeIngredients, NotFoodError } from "@/services/deepseek";
import { useRouter } from "expo-router";
import BigLoading from "@/components/BigLoading";
import { useProfileStore } from "@/stores/use-profile-store";

export default function ScannerScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const router = useRouter();
  const {
    setExtractedText,
    setAnalysisResult,
    reset,
    setNutritionImageUri,
    setDietaryPrefs,
    setHealthConditions,
  } = useScanStore();

  const { dietaryPrefs, healthConditions } = useProfileStore((state) => state);

  console.log("scan", {
    healthConditions,
    dietaryPrefs,
  });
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
      ToastAndroid.showWithGravity(
        "Text extraction is not supported on this device.",
        ToastAndroid.BOTTOM,
        ToastAndroid.LONG,
      );
      return;
    }

    try {
      setIsLoading(true);
      reset();

      setStatusMessage("Extracting text from image...");
      const extractedTexts = await extractTextFromImage(path);
      const text = extractedTexts.join("\n");

      if (!text.trim()) {
        setStatusMessage("No text found. Try a clearer photo.");
        return;
      }

      setStatusMessage("Analyzing ingredients with AI...");
      const analysis = await analyzeIngredients({
        ingredientsText: text,
        healthConditions,
        dietaryPrefs,
      });
      setAnalysisResult(analysis);
      setExtractedText(text);
      setDietaryPrefs(dietaryPrefs);
      setHealthConditions(healthConditions);

      useHistoryStore.getState().addEntry({
        imageUri: path,
        analysisResult: analysis,
        dietaryPrefs,
        healthConditions,
      });

      router.navigate("/product-analysis");
    } catch (error) {
      console.log("processImage error", error);

      if (error instanceof NotFoodError) {
        ToastAndroid.showWithGravity(
          `Not a food label. ${error.reason}`,
          ToastAndroid.BOTTOM,
          ToastAndroid.SHORT,
        );
      } else {
        ToastAndroid.showWithGravity(
          "Something went wrong. Try again.",
          ToastAndroid.BOTTOM,
          ToastAndroid.SHORT,
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="relative flex-1">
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
        </View>
      </Container>

      <BigLoading show={isLoading} message={statusMessage} />
    </View>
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
