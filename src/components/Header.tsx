import { TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";
import { Image } from "expo-image";
import { useRouter } from "expo-router";

const back = require("@/assets/images/back.png");
type Props = {
  title?: string;
  withBack?: boolean;
};
const Header = ({ title, withBack }: Props) => {
  const router = useRouter();
  const onPressBack = () => {
    router.back();
  };
  return (
    <View className="gap-4 mt-4">
      <View className="flex-row gap-2 justify-center items-center">
        {withBack && (
          <TouchableOpacity
            style={{
              position: "absolute",
              left: 0,
            }}
            onPress={onPressBack}
          >
            <Image
              source={back}
              style={{
                width: 20,
                height: 20,
              }}
            />
          </TouchableOpacity>
        )}
        <ThemedText className="font-archivoBold text-center text-3xl">
          {title}
        </ThemedText>
      </View>
      <View className="w-full h-[2px] bg-black" />
    </View>
  );
};

export default Header;
