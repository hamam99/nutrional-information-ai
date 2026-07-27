import { ImageSourcePropType, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { ThemedText } from "@/components/themed-text";
import { Href, usePathname, useRouter } from "expo-router";

type Tab = {
  name: string;
  label: string;
  href: Href;
  icon: ImageSourcePropType;
  iconWidth: number;
  iconHeight: number;
};

const TABS: Tab[] = [
  {
    name: "index",
    label: "SCANNER",
    href: "/" as Href,
    icon: require("@/assets/images/tab-scanner.svg"),
    iconWidth: 26,
    iconHeight: 21,
  },
  {
    name: "history",
    label: "HISTORY",
    href: "/history" as Href,
    icon: require("@/assets/images/tab-history.svg"),
    iconWidth: 21,
    iconHeight: 21,
  },
  {
    name: "profile",
    label: "PROFILE",
    href: "/profile" as Href,
    icon: require("@/assets/images/tab-profile.svg"),
    iconWidth: 19,
    iconHeight: 19,
  },
];

export default function CustomTabBar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (name: string) =>
    pathname === `/${name}` || (name === "index" && pathname === "/");

  return (
    <View className="flex-row bg-[#F9F9F9] border-t-[3px] border-black">
      {TABS.map((tab, i) => {
        const active = isActive(tab.name);

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={() => router.push(tab.href)}
            activeOpacity={0.8}
            className={`flex-1 items-center justify-center py-2 ${
              i === 1 ? "border-l-[3px] border-black" : ""
            } h-[72px] ${
              active
                ? "bg-custom_accent border-t-[3px] border-black -mt-[3px] h-[75px]"
                : ""
            }`}
          >
            <View className="items-center gap-1 pb-1">
              <Image
                source={tab.icon}
                style={{ width: tab.iconWidth, height: tab.iconHeight }}
                contentFit="contain"
                tintColor={active ? "#000000" : "#4C4546"}
              />
              <ThemedText
                className={`font-jetBrainsMonoBold text-[14px] uppercase tracking-widest ${
                  active ? "text-black" : "text-custom_charcoal"
                }`}
              >
                {tab.label}
              </ThemedText>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
