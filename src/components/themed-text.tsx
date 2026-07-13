import { StyleSheet, Text, type TextProps } from "react-native";

import { Fonts, ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type ThemedTextProps = TextProps & {
  type?:
    | "default"
    | "title"
    | "small"
    | "smallBold"
    | "subtitle"
    | "link"
    | "linkPrimary"
    | "code";
  themeColor?: ThemeColor;
  className?: string;
};

export function ThemedText({
  className,
  style,
  type = "default",
  themeColor,
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();
  // const fontFamily =
  //   type === "title" || type === "subtitle"
  //     ? "ArchivoNarrow-SemiBold"
  //     : type === "smallBold"
  //       ? "ArchivoNarrow-Bold"
  //       : type === "code"
  //         ? "JetBrainsMono-Medium"
  //         : "ArchivoNarrow-Medium";
  // const shouldUseDefaultFontFamily = !className || !/\bfont-/.test(className);

  return (
    <Text
      style={[
        // { color: theme[themeColor ?? "text"] },
        // shouldUseDefaultFontFamily && { fontFamily },
        // type === "default" && styles.default,
        // type === "title" && styles.title,
        // type === "small" && styles.small,
        // type === "smallBold" && styles.smallBold,
        // type === "subtitle" && styles.subtitle,
        // type === "link" && styles.link,
        // type === "linkPrimary" && styles.linkPrimary,
        // type === "code" && styles.code,
        style,
      ]}
      className={className}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  title: {
    fontSize: 48,
    lineHeight: 52,
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
  },
  link: {
    lineHeight: 30,
    fontSize: 14,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 14,
    color: "#3c87f7",
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
});
