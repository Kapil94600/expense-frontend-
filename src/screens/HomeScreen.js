import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { PieChart } from "react-native-chart-kit";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "../utils/api";

/* 🎨 CATEGORY COLORS */
const CATEGORY_COLORS = {
  food: "#22C55E",
  travel: "#3B82F6",
  shopping: "#F59E0B",
  bills: "#EF4444",
  entertainment: "#A855F7",
  default: "#6366F1",
};

export default function HomeScreen({ navigation }) {
  const [total, setTotal] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [topCategory, setTopCategory] = useState(null);

  const loadDashboard = async () => {
    const res = await api.get("/expenses");
    calculate(res.data || []);
  };

  const calculate = (data) => {
    const now = new Date();

    const month = data.filter((e) => {
      const d = new Date(e.date);
      return (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      );
    });

    const totalAmount = month.reduce(
      (s, e) => s + Number(e.amount),
      0
    );
    setTotal(totalAmount);

    const map = {};
    month.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });

    const sorted = Object.entries(map).sort(
      (a, b) => b[1] - a[1]
    );

    if (sorted.length > 0) {
      setTopCategory(sorted[0][0]);
    }

    const colors = [
      "#34D399",
      "#60A5FA",
      "#FBBF24",
      "#F87171",
      "#A78BFA",
    ];

    setChartData(
      sorted.slice(0, 4).map(([k, v], i) => ({
        name: k,
        amount: v,
        color: colors[i],
        legendFontColor: "#6B7280",
        legendFontSize: 12,
      }))
    );
  };

  useFocusEffect(useCallback(() => { loadDashboard(); }, []));

  const logout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("token");
          navigation.replace("Login");
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#EEF2F7" }}>
      {/* HEADER */}
      <View
        style={{
          paddingTop: 44,
          paddingBottom: 20,
          paddingHorizontal: 20,
          backgroundColor: "#4F46E5",
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "800",
            color: "#FFFFFF",
          }}
        >
          Dashboard
        </Text>
      </View>

      {/* TOTAL CARD */}
      <LinearGradient
        colors={["#6366F1", "#4F46E5"]}
        style={{
          marginHorizontal: 16,
          marginTop: 30,
          borderRadius: 26,
          padding: 20,
          elevation: 6,

        }}
      >
        <Text style={{ color: "white", opacity: 0.9 }}>
          This Month
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 34,
            fontWeight: "800",
            marginVertical: 6,
          }}
        >
          ₹{total}
        </Text>

        {topCategory && (
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor:
                CATEGORY_COLORS[topCategory] || "#22C55E",
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 12,
              marginTop: 6,
                  marginTop:10
            }}
          >
            <Text style={{ color: "white", fontSize: 12 }}>
              Top: {topCategory}
            </Text>
          </View>
        )}
      </LinearGradient>

      {/* CHART CARD */}
      {chartData.length > 0 && (
        <View
          style={{
            backgroundColor: "white",
            margin: 16,
            borderRadius: 24,
            paddingVertical: 10,
            elevation: 4,
            marginTop: 35
          }}
        >
          <Text
            style={{
              marginLeft: 16,
              marginBottom: 6,
              fontWeight: "600",
            }}
          >
            Spending Breakdown
          </Text>

          <PieChart
            data={chartData}
            width={Dimensions.get("window").width - 60}
            height={220}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="10"
            absolute
            chartConfig={{ color: () => "#000" }}
          />
        </View>
      )}

      {/* ACTIONS */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 16,
          marginBottom: 12,
          marginTop: 10
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate("Expenses")}
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            padding: 16,
            borderRadius: 18,
            elevation: 3,
            marginRight: 8,

          }}
        >
          <Ionicons name="list" size={20} />
          <Text style={{ marginTop: 6, fontWeight: "600" }}>
            View Expenses
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("AddExpense")}
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            padding: 16,
            borderRadius: 18,
            elevation: 3,
            marginLeft: 8,
          }}
        >
          <Ionicons name="add-circle" size={20} />
          <Text style={{ marginTop: 6, fontWeight: "600" }}>
            Add Expense
          </Text>
        </TouchableOpacity>
      </View>

      {/* LOGOUT (BOTTOM) */}
      <View style={{ margin: 16, marginTop: 8 }}>
        <TouchableOpacity
          onPress={logout}
          style={{
            backgroundColor: "#ffffff",
            padding: 16,
            borderRadius: 18,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            elevation: 3,
            marginTop: 15
          }}
        >
          <Ionicons
            name="log-out-outline"
            size={20}
            color="#000000"
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              color: "#000000",
              fontWeight: "700",
              fontSize: 16,
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </View>

      {/* BOTTOM FILLER */}
      <View style={{ flex: 1 }} />
    </View>
  );
}
