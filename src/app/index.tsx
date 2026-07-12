import { StyleSheet, TouchableOpacity, View } from "react-native";

import Container from "@/components/Container";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";

import {
  launchCameraAsync,
  launchImageLibraryAsync,
  PermissionStatus,
  requestCameraPermissionsAsync,
  requestMediaLibraryPermissionsAsync,
} from "expo-image-picker";
import { extractTextFromImage, isSupported } from "expo-text-extractor";
import { useState } from "react";

export default function ScannerScreen() {
  const [message, setMessage] = useState("");

  const onPickGallery = async () => {
    try {
      const cameraPermissionResult =
        await requestMediaLibraryPermissionsAsync();
      if (cameraPermissionResult.status !== PermissionStatus.GRANTED) {
        return;
      }

      const result = await launchImageLibraryAsync({ mediaTypes: ["images"] });

      if (!result.canceled) {
        const path = result.assets?.at(0)?.uri;
        await processImage(path);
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
      }
    } catch (error) {
      console.log(error);
    }
    // setCameraPermission(cameraPermissionResult.status);
  };

  const processImage = async (path?: string) => {
    if (!path) return;
    if (!isSupported) {
      return;
    }

    try {
      const extractedTexts = await extractTextFromImage(path);
      console.log("extractedTexts", { extractedTexts });
    } catch (error) {
      console.log("extractedTexts", { error });
    } finally {
    }
  };

  return (
    <Container className="px-5">
      <View className="gap-4">
        <ThemedText className="font-archivoBold  text-center text-3xl">
          {`SCAN TO\nUNDERSTAND`}
        </ThemedText>
        <View className="w-full h-[2px] bg-black" />
        <ThemedText className="font-archivoRegular text-custom_charcoal text-xs text-center">
          ALIGN BARCODE OR INGREDIENT LABEL WITHIN FRAME
        </ThemedText>
      </View>

      <View>
        <TouchableOpacity
          onPress={onPickGallery}
          className="bg-custom_accent h-[66px] w-full justify-center align-middle border-[4px] border-black "
        >
          <View className="absolute bottom-[-4px] w-full h-[6px] bg-red-800 " />
          <ThemedText className="font-archivoBold text-custom_charcoal text-center text-2xl">
            SCAN
          </ThemedText>
        </TouchableOpacity>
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
