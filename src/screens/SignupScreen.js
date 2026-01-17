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

import api from "../utils/api";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      const res = await api.post("/auth/register", {
        email,
        password,
      });

      // auto login
      if (res.data.token) {
        await AsyncStorage.setItem("token", res.data.token);
        navigation.replace("Home");
      } else {
        Alert.alert("Success", "Account created. Please login.");
        navigation.replace("Login");
      }
    } catch (err) {
      Alert.alert(
        "Signup Failed",
        err.response?.data?.error || "Something went wrong"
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
          height: 250,
        }}
      >
        <Text
          style={{
            fontSize: 35,
            fontWeight: "800",
            color: "white",
          }}
        >
          Create Account 🚀
        </Text>
        <Text
          style={{
            color: "rgba(255,255,255,0.85)",
            marginTop: 6,
            fontSize: 15,
          }}
        >
          Start tracking your expenses
        </Text>
      </LinearGradient>

      {/* SIGNUP CARD */}
      <View
        style={{
          backgroundColor: "white",
          marginHorizontal: 16,
          marginTop: -50,
          borderRadius: 24,
          padding: 20,
          elevation: 6,
        }}
      >
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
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

        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Password
        </Text>
        <TextInput
          placeholder="Create password"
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

      {/* SIGNUP BUTTON */}
      <TouchableOpacity
        onPress={signup}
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
            Sign Up
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* FOOTER */}
      <View style={{ alignItems: "center", marginTop: 10 }}>
        <Text style={{ color: "#6B7280" }}>
          Already have an account?
        </Text>
        <TouchableOpacity onPress={() => navigation.replace("Login")}>
          <Text
            style={{
              color: "#4F46E5",
              fontWeight: "700",
              marginTop: 4,
            }}
          >
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
