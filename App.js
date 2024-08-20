import { useState, useEffect } from "react";
import AppNavigator from "./navigation/appNavigator";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat: require("./assets/fonts/Montserrat-Regular.ttf"),
    Montserrat_Light: require("./assets/fonts/Montserrat-Light.ttf"),
    Montserrat_Bold: require("./assets/fonts/Montserrat-Bold.ttf"),
    Roboto: require("./assets/fonts/Roboto-Regular.ttf"),
    Poppins: require("./assets/fonts/Poppins-Regular.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      setAppIsReady(true);
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!appIsReady) {
    return null;
  }

  return <AppNavigator />;
}
