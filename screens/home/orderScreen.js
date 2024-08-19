import React from "react";
import { View, StyleSheet } from "react-native";
import Header from "../../components/header/Header";
import OrderForm from "../../components/form/OrderForm";

export default function OrderScreen() {
  return (
    <View style={styles.container}>
      <Header title="Create Order" arrow={true} />
      <View style={styles.content}>
        <OrderForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
