import { View, Text, Dimensions, ScrollView } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import api from "../utils/api";

export default function ChartScreen() {
  const [chartData, setChartData] = useState([]);

  const loadChart = async () => {
    const res = await api.get("/expenses");
    const expenses = res.data;

    const now = new Date();
    const monthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      );
    });

    // category wise sum
    const map = {};
    monthExpenses.forEach((e) => {
      map[e.category] =
        (map[e.category] || 0) + Number(e.amount);
    });

    const colors = [
      "#FF6384",
      "#36A2EB",
      "#FFCE56",
      "#4CAF50",
      "#9C27B0",
    ];

    const data = Object.keys(map).map((key, index) => ({
      name: key,
      amount: map[key],
      color: colors[index % colors.length],
      legendFontColor: "#333",
      legendFontSize: 14,
    }));

    setChartData(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadChart();
    }, [])
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        📊 Category Wise Spending (This Month)
      </Text>

      {chartData.length > 0 ? (
        <PieChart
          data={chartData}
          width={Dimensions.get("window").width - 30}
          height={220}
          chartConfig={{
            color: () => "#000",
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      ) : (
        <Text>No data available</Text>
      )}
    </ScrollView>
  );
}
