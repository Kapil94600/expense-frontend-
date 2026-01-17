import { View, Text, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function AppHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  showLogout = false,
  onLogout,
}) {
  return (
    <LinearGradient
      colors={["#6366F1", "#4F46E5"]}
      style={{
        paddingTop: 44,
        paddingBottom: 22,
        paddingHorizontal: 18,
        borderBottomLeftRadius: 26,
        borderBottomRightRadius: 26,
      }}
    >
      {/* TOP ROW */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* BACK */}
        {showBack ? (
          <TouchableOpacity onPress={onBack}>
            <Ionicons
              name="arrow-back"
              size={22}
              color="white"
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 22 }} />
        )}

        {/* LOGOUT */}
        {showLogout ? (
          <TouchableOpacity onPress={onLogout}>
            <Ionicons
              name="log-out-outline"
              size={22}
              color="white"
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 22 }} />
        )}
      </View>

      {/* TITLE */}
      <Text
        style={{
          color: "white",
          fontSize: 24,
          fontWeight: "800",
          marginTop: 14,
        }}
      >
        {title}
      </Text>

      {/* SUBTITLE */}
      {subtitle && (
        <Text
          style={{
            color: "rgba(255,255,255,0.85)",
            marginTop: 4,
          }}
        >
          {subtitle}
        </Text>
      )}
    </LinearGradient>
  );
}
