import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EditExpenseScreen from "./src/screens/EditExpenseScreen";
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddExpenseScreen from "./src/screens/AddExpenseScreen";

import ChartScreen from "./src/screens/ChartScreen";
import ExpensesScreen from "./src/screens/ExpensesScreen";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Login" component={LoginScreen}  options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }}  />
        <Stack.Screen name="Expenses" component={ExpensesScreen}  options={{ headerShown: false }} />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="AddExpense" component={AddExpenseScreen} options={{ headerShown: false }} />
        <Stack.Screen name="EditExpense" component={EditExpenseScreen}  options={{ headerShown: false }} />

        <Stack.Screen name="Charts" component={ChartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
