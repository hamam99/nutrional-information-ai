import { TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

function Chip({
  label,
  onPress = () => {},
  disabled,
  isActive,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  isActive?: boolean;
}) {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      className={`px-2 py-2 border-[3px] border-black ${
        isActive ? "bg-custom_accent" : "bg-white"
      }`}
      style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }}
    >
      <ThemedText className="font-jetBrainsMonoBold text-sm uppercase text-center">
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
}

export default Chip;
