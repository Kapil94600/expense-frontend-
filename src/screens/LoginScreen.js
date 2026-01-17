import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import api from "../utils/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      const res = await api.post("/auth/login", { email, password });
      await AsyncStorage.setItem("token", res.data.token);
      navigation.replace("Home");
    } catch (err) {
      Alert.alert(
        "Login Failed",
        err.response?.data?.error || "Invalid credentials"
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F3FA" }}>
      {/* HEADER */}
      <LinearGradient
        colors={["#6366F1", "#4F46E5"]}
        style={{
          paddingTop: 70,
          paddingBottom: 40,
          paddingHorizontal: 24,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          height: 250
        }}
      >
        <Text
          style={{
            fontSize: 35,
            fontWeight: "800",
            color: "white",
          }}
        >
          Welcome Back 👋
        </Text>
        <Text
          style={{
            color: "rgba(255,255,255,0.85)",
            marginTop: 6,
            fontSize: 15
          }}
        >
          Login to manage your expenses
        </Text>
      </LinearGradient>

      {/* LOGIN CARD */}
      <View
        style={{
          backgroundColor: "white",
          marginHorizontal: 16,
          marginTop: -50,
          borderRadius: 24,
          padding: 20,
          elevation: 6,
          height: 250
        }}
      >
        {/* EMAIL */}
        <Text style={{ fontWeight: "600", marginBottom: 6, marginTop: 10 }}>
          Email
        </Text>
        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 14,
            padding: 14,
            marginBottom: 14,
          }}
        />

        {/* PASSWORD */}
        <Text style={{ fontWeight: "600", marginBottom: 6, marginTop: 10 }}>
          Password
        </Text>
        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 14,
            padding: 14,
          }}
        />
      </View>

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        onPress={login}
        style={{
          margin: 16,
          marginTop: 34,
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
            Login
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* FOOTER */}
      <View style={{ alignItems: "center", marginTop: 12 }}>

        <TouchableOpacity onPress={() => navigation.replace("Signup")}>
          <Text style={{ color: "#4F46E5", fontWeight: "700" }}>
            Create an account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
