import React, { useEffect } from "react";
import {
  StyleSheet,
  SafeAreaView,
  ScrollView,
  BackHandler,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../../components/header/Header";
import OrderForm from "../../components/form/OrderForm";

export default function CreateOrderScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <>
      <SafeAreaView style={styles.header}>
        <Header title="Create Order" arrow={true} />
      </SafeAreaView>
      <ScrollView>
        <OrderForm />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#1A3B5D",
  },
});
