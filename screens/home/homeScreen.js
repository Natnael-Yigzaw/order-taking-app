import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Entypo from "@expo/vector-icons/Entypo";
import Header from "../../components/header/Header";
import Search from "../../components/search/Search";

export default function HomeScreen() {
  const navigation = useNavigation();

  navigateToOrderScreen = () => {
    navigation.navigate("Order");
  };

  return (
    <SafeAreaView style={styles.container}>
      <SafeAreaView style={styles.header}>
        <Header title="Orders" />
      </SafeAreaView>
      <Search />
      <View style={styles.content}>
        <Text>There is no registered orders</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={navigateToOrderScreen}
      >
        <Entypo name="add-to-list" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#F9F9F9",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  addButton: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "#FFEE58",
    width: 70,
    height: 70,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
});
