import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export const categoryIcon = (category, color) => {
  switch (category.toLowerCase()) {
    case "food":
      return <Ionicons name="fast-food" size={22} color={color} />;
    case "travel":
      return <Ionicons name="airplane" size={22} color={color} />;
    case "shopping":
      return <Ionicons name="cart" size={22} color={color} />;
    case "bills":
      return <MaterialIcons name="receipt-long" size={22} color={color} />;
    default:
      return <Ionicons name="wallet" size={22} color={color} />;
  }
};
