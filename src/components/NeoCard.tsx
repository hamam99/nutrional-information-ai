import { View } from "react-native";

function NeoCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <View className="relative mt-4">
      <View className="absolute top-1 left-1 right-[-4px] bottom-[-4px] bg-black rounded-sm" />
      <View
        className={`bg-white p-4 border-[3px] border-black rounded-sm ${className ?? ""}`}
      >
        {children}
      </View>
    </View>
  );
}

export default NeoCard;
