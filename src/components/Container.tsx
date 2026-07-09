import clsx from "clsx";
import { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedView } from "./themed-view";

type Props = {
  children?: ReactNode;
  className?: string;
};
const Container = ({ children, className }: Props) => {
  return (
    <SafeAreaView className={clsx("flex-1 w-full h-full", className)}>
      <ThemedView className={`flex-1 w-full h-full`}>{children}</ThemedView>
    </SafeAreaView>
  );
};

export default Container;
