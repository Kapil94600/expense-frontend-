import { Appearance } from "react-native";

export const isDark = Appearance.getColorScheme() === "dark";

export const COLORS = isDark
  ? {
      primary: "#8B5CF6",
      secondary: "#22D3EE",
      danger: "#F87171",
      bg: "#0F172A",
      card: "#111827",
      text: "#E5E7EB",
      muted: "#9CA3AF",
    }
  : {
      primary: "#6C63FF",
      secondary: "#00C9A7",
      danger: "#FF4D4F",
      bg: "#F6F7FB",
      card: "#FFFFFF",
      text: "#1F2937",
      muted: "#6B7280",
    };

export const SHADOW = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.12,
  shadowRadius: 14,
  elevation: 6,
};
