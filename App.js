import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import LoginForm from "./src/screens/LoginForm";
import SignUp from "./src/screens/SignUp";
import DetailScreen from "./src/screens/DetailScreen";
import LoginOrSignup from "./src/screens/LoginOrSignup";
import CreateProfile from "./src/screens/CreateProfile";

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="LoginOrSignup" // Start from login/signup choice
    >
      <Stack.Screen name="LoginOrSignup" component={LoginOrSignup} />
      <Stack.Screen name="LoginForm" component={LoginForm} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="CreateProfile" component={CreateProfile} />
      <Stack.Screen name="DetailScreen" component={DetailScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}
