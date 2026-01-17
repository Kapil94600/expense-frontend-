import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import api from "../utils/api";

export default function EditExpenseScreen({ route, navigation }) {
  const { expense } = route.params;

  const [amount, setAmount] = useState(String(expense.amount));
  const [category, setCategory] = useState(expense.category);
  const [date, setDate] = useState(new Date(expense.date));
  const [show, setShow] = useState(false);

  const update = async () => {
    if (!amount || !category) return;

    await api.put(`/expenses/${expense._id}`, {
      amount,
      category,
      date,
    });

    navigation.goBack();
  };

  const remove = () => {
    Alert.alert("Delete Expense", "This cannot be undone", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await api.delete(`/expenses/${expense._id}`);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F3FA" }}>
      {/* HEADER */}
      <LinearGradient
        colors={["#6366F1", "#4F46E5"]}
        style={{
          padding: 22,
          paddingTop: 44,
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
          height: 130,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginRight: 12 }}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>

          <Text style={{ fontSize: 26, fontWeight: "800", color: "white" }}>
            Edit Expense
          </Text>
        </View>
      </LinearGradient>

      {/* FORM CARD */}
      <View
        style={{
          backgroundColor: "white",
          marginHorizontal: 16,
          marginTop: -30,
          borderRadius: 22,
          padding: 18,
          elevation: 6,
        }}
      >
        {/* AMOUNT */}
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Amount
        </Text>
        <TextInput
          value={amount}
          keyboardType="numeric"
          onChangeText={setAmount}
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 14,
            padding: 14,
            marginBottom: 14,
          }}
        />

        {/* CATEGORY */}
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Category
        </Text>
        <TextInput
          value={category}
          onChangeText={setCategory}
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 14,
            padding: 14,
            marginBottom: 14,
          }}
        />

        {/* DATE */}
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Date
        </Text>
        <TouchableOpacity
          onPress={() => setShow(true)}
          style={{
            backgroundColor: "#EEF2FF",
            padding: 14,
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text>{date.toDateString()}</Text>
          <Ionicons name="calendar" size={18} color="#4F46E5" />
        </TouchableOpacity>

        {show && (
          <DateTimePicker
            value={date}
            mode="date"
            onChange={(_, d) => {
              setShow(false);
              if (d) setDate(d);
            }}
          />
        )}
      </View>

      {/* UPDATE BUTTON */}
      <TouchableOpacity
        onPress={update}
        style={{
          margin: 16,
          marginTop: 24,
          borderRadius: 18,
          overflow: "hidden",
          elevation: 6,
        }}
      >
        <LinearGradient
          colors={["#6366F1", "#4F46E5"]}
          style={{ padding: 16, alignItems: "center" }}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>
            Update Expense
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* DELETE */}
      <TouchableOpacity
        onPress={remove}
        style={{
          marginHorizontal: 16,
          padding: 14,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: "#FCA5A5",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#EF4444", fontWeight: "600" }}>
          Delete Expense
        </Text>
      </TouchableOpacity>
    </View>
  );
}
