import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const api = axios.create({
  baseURL: "http://192.168.1.8:5000", // ✅ FIXED
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // ✅ safety
});

// 🔐 Automatically attach token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Global response error handling (BEST PRACTICE)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token invalid / expired
      await AsyncStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

export default api;
