import clsx from "clsx";
import { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children?: ReactNode;
  className?: string;
};
const Container = ({ children, className }: Props) => {
  return (
    <SafeAreaView className={clsx("flex-1 w-full h-full bg-white", className)}>
      {children}
    </SafeAreaView>
  );
};

export default Container;
