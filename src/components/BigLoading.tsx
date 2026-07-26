import { ActivityIndicator, View } from "react-native";
import { ThemedText } from "./themed-text";

type Props = {
  show?: boolean;
  message?: string;
};

export default function BigLoading({ show, message = "Loading..." }: Props) {
  if (!show) return null;

  return (
    <View className="absolute inset-0 z-50 bg-white/80 justify-center items-center gap-4">
      <ActivityIndicator size="large" />
      <ThemedText className="font-archivoRegular text-lg text-custom_charcoal">
        {message}
      </ThemedText>
    </View>
  );
}
