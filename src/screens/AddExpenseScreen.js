import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import api from "../utils/api";

export default function AddExpenseScreen({ navigation }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const save = async () => {
    if (!amount || !category) return;
    await api.post("/expenses", { amount, category, date });
    navigation.goBack();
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
            Add Expense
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
          placeholder="Enter amount"
          keyboardType="numeric"
          value={amount}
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
          placeholder="Food, Rent, Travel..."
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

      {/* SAVE BUTTON */}
      <TouchableOpacity
        onPress={save}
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
          style={{
            padding: 16,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "700",
            }}
          >
            Save Expense
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}
