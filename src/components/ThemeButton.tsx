import clsx from "clsx";
import { Image } from "expo-image";
import { TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

type Props = {
  classNameContainer?: string;
  label?: string;
  classNameLabel?: string;
  iconSource?: React.ComponentProps<typeof Image>["source"];
  onPress?: () => void;
  leftIcon?: React.ReactNode;
};

const ThemeButton = ({
  onPress,
  label,
  classNameContainer,
  classNameLabel,
  iconSource,
  leftIcon,
}: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={clsx(
        "bg-custom_accent h-[66px] w-full  align-middle border-[2px] border-black flex-row items-center justify-center gap-2",
        classNameContainer,
      )}
    >
      {Boolean(leftIcon) && leftIcon}

      <ThemedText
        className={clsx(
          "font-archivoBold text-custom_charcoal text-center text-2xl",
          classNameLabel,
        )}
      >
        {label}
      </ThemedText>
      <View className="absolute bottom-[-6px] right-[-4px] w-full h-[6px] bg-black " />
      <View className="absolute right-[-4px] top-[4px] w-[6px] h-full bg-black" />
    </TouchableOpacity>
  );
};

export default ThemeButton;
