import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/intro/splashScreen";
import HomeScreen from "../screens/home/homeScreen";
import OrderScreen from "../screens/home/createOrderScreen";
import AllOrdersScreen from "../screens/home/allOrdersScreen";
import InProgressOrdersScreen from "../screens/home/inProgressOrdersScreen";
import ReadyOrdersScreen from "../screens/home/readyOrdersScreen";
import SettingsScreen from "../screens/user/settingScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Order" component={OrderScreen} />
        <Stack.Screen name="All" component={AllOrdersScreen} />
        <Stack.Screen name="In Progress" component={InProgressOrdersScreen} />
        <Stack.Screen name="Ready" component={ReadyOrdersScreen} />
        <Stack.Screen name="Setting" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
