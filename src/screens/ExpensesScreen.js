import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
} from "react-native";
import { useState, useCallback, useMemo } from "react";
import { useFocusEffect } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import api from "../utils/api";

export default function ExpensesScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [sortModal, setSortModal] = useState(false);
  const [sortType, setSortType] = useState("newest");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const loadExpenses = async () => {
    const res = await api.get("/expenses");
    setExpenses(res.data || []);
  };

  useFocusEffect(useCallback(() => { loadExpenses(); }, []));

  const deleteExpense = (id) => {
    Alert.alert("Delete expense?", "This cannot be undone", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await api.delete(`/expenses/${id}`);
          loadExpenses();
        },
      },
    ]);
  };

  const visibleExpenses = useMemo(() => {
    let data = [...expenses];

    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (e) =>
          e.category.toLowerCase().includes(q) ||
          String(e.amount).includes(q)
      );
    }

    if (startDate)
      data = data.filter((e) => new Date(e.date) >= startDate);
    if (endDate)
      data = data.filter((e) => new Date(e.date) <= endDate);

    switch (sortType) {
      case "oldest":
        data.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "high":
        data.sort((a, b) => b.amount - a.amount);
        break;
      case "low":
        data.sort((a, b) => a.amount - b.amount);
        break;
      default:
        data.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return data;
  }, [expenses, search, sortType, startDate, endDate]);

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F3FA" }}>
      {/* HEADER */}
      {/* HEADER */}
      <LinearGradient
        colors={["#6366F1", "#4F46E5"]}
        style={{
          padding: 22,
          paddingTop: 44,
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
          height: 125,
        }}
      >
        {/* TOP ROW */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {/* BACK BUTTON */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginRight: 12 }}
          >
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          {/* TITLE */}
          <Text
            style={{
              fontSize: 28,
              fontWeight: "800",
              color: "white",
            }}
          >
            Expenses
          </Text>
        </View>
      </LinearGradient>


      {/* SEARCH BAR */}
      <View
        style={{
          marginHorizontal: 16,
          marginTop: -22,
          backgroundColor: "#EEF2FF",
          borderRadius: 20,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          elevation: 4,

        }}
      >
        <Ionicons name="search" size={18} color="#4F46E5" />
        <TextInput
          placeholder="Search by category or amount"
          placeholderTextColor="#6B7280"
          value={search}
          onChangeText={setSearch}
          style={{
            flex: 1,
            padding: 14,
            color: "#111827",
          }}
        />
      </View>

      {/* FILTER BUTTONS */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          marginVertical: 14,
        }}
      >
        {[
          ["Sort", "swap-vertical"],
          ["Start", "calendar"],
          ["End", "calendar-outline"],
        ].map(([label, icon], i) => (
          <TouchableOpacity
            key={label}
            onPress={
              label === "Sort"
                ? () => setSortModal(true)
                : label === "Start"
                  ? () => setShowStart(true)
                  : () => setShowEnd(true)
            }
            style={{
              flex: 1,
              marginHorizontal: 4,
              borderWidth: 1,
              borderColor: "#C7D2FE",
              backgroundColor: "white",
              paddingVertical: 10,
              borderRadius: 16,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons
              name={icon}
              size={16}
              color="#4F46E5"
              style={{ marginRight: 6 }}
            />
            <Text style={{ color: "#4F46E5", fontWeight: "600" }}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={visibleExpenses}
        keyExtractor={(i) => i._id}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <LinearGradient
            colors={["#6366F1", "#4F46E5"]}
            style={{
              borderRadius: 22,
              padding: 16,
              marginBottom: 16,
              elevation: 6,
            }}
          >
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("EditExpense", { expense: item })
              }
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: "700", color: "white" }}>
                  {item.category}
                </Text>
                <Text style={{ color: "rgba(255,255,255,0.85)" }}>
                  {new Date(item.date).toDateString()}
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "800",
                  color: "white",
                }}
              >
                ₹{item.amount}
              </Text>

              <TouchableOpacity
                onPress={() => deleteExpense(item._id)}
                style={{ marginLeft: 12 }}
              >
                <Ionicons name="trash-outline" size={20} color="white" />
              </TouchableOpacity>
            </TouchableOpacity>
          </LinearGradient>
        )}
      />

      {/* ADD BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.navigate("AddExpense")}
        style={{
          position: "absolute",
          right: 20,
          bottom: 20,
          backgroundColor: "#4F46E5",
          width: 64,
          height: 64,
          borderRadius: 32,
          alignItems: "center",
          justifyContent: "center",
          elevation: 10,
        }}
      >
        <Ionicons name="add" size={34} color="white" />
      </TouchableOpacity>

      {/* SORT MODAL */}
      <Modal transparent visible={sortModal} animationType="fade">
        <TouchableOpacity
          onPress={() => setSortModal(false)}
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.45)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              width: "80%",
              borderRadius: 20,
              padding: 16,
            }}
          >
            {[
              ["newest", "Newest first"],
              ["oldest", "Oldest first"],
              ["high", "Amount: High → Low"],
              ["low", "Amount: Low → High"],
            ].map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => {
                  setSortType(key);
                  setSortModal(false);
                }}
                style={{ paddingVertical: 14 }}
              >
                <Text style={{ fontWeight: "500" }}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* DATE PICKERS */}
      {showStart && (
        <DateTimePicker
          value={startDate || new Date()}
          mode="date"
          onChange={(_, d) => {
            setShowStart(false);
            if (d) setStartDate(d);
          }}
        />
      )}
      {showEnd && (
        <DateTimePicker
          value={endDate || new Date()}
          mode="date"
          onChange={(_, d) => {
            setShowEnd(false);
            if (d) setEndDate(d);
          }}
        />
      )}
    </View>
  );
}
