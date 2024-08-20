import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  BackHandler,
  ToastAndroid,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Entypo from "@expo/vector-icons/Entypo";
import Header from "../../components/header/Header";
import Tabs from "../../components/tabs/Tabs";
import Navbar from "../../components/navbar/Navbar";
// import Search from "../../components/search/Search";
import AllOrdersScreen from "./allOrdersScreen";
import InProgressOrdersScreen from "./inProgressOrdersScreen";
import ReadyOrdersScreen from "./readyOrdersScreen";

export default function HomeScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [activeTab, setActiveTab] = useState(0);
  const [backPressedOnce, setBackPressedOnce] = useState(false); // State for double-back press

  useEffect(() => {
    if (route.params && route.params.selectedTab) {
      if (route.params.selectedTab === "All") {
        setActiveTab(0);
      } else if (route.params.selectedTab === "In Progress") {
        setActiveTab(1);
      } else if (route.params.selectedTab === "Ready") {
        setActiveTab(2);
      }
    }
  }, [route.params]);

  useEffect(() => {
    const backAction = () => {
      if (backPressedOnce) {
        BackHandler.exitApp();
      } else {
        setBackPressedOnce(true);
        ToastAndroid.show("Press back again to exit", ToastAndroid.SHORT);

        setTimeout(() => {
          setBackPressedOnce(false);
        }, 2000);
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [backPressedOnce]);

  const handleTabPress = (tabIndex) => {
    setActiveTab(tabIndex);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return <AllOrdersScreen />;
      case 1:
        return <InProgressOrdersScreen />;
      case 2:
        return <ReadyOrdersScreen />;
      default:
        return null;
    }
  };

  const navigateToOrderScreen = () => {
    navigation.navigate("Order");
  };

  return (
    <SafeAreaView style={styles.container}>
      <SafeAreaView style={styles.header}>
        <Header title="Orders" />
      </SafeAreaView>
      <Tabs activeTab={activeTab} onTabPress={handleTabPress} />
      {/* <Search /> */}
      <View style={styles.content}>{renderContent()}</View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={navigateToOrderScreen}
      >
        <Entypo name="add-to-list" size={30} color="#FFFFFF" />
      </TouchableOpacity>
      <Navbar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#1A3B5D",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  addButton: {
    position: "absolute",
    bottom: 90,
    right: 25,
    backgroundColor: "#1A3B5D",
    width: 65,
    height: 65,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
});
