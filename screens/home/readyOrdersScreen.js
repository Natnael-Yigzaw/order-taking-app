import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import orderImg from "../../assets/images/order-img3.png";

const ReadyOrdersScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.centeredContent}>
        <Image style={styles.image} source={orderImg} />
        <Text style={styles.text}>No orders are ready for pickup!</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centeredContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 130,
    height: 130,
  },
  text: {
    fontSize: 14,
    color: "rgba(0, 0, 0, 0.5)",
    marginTop: 5,
    fontFamily: "Roboto",
  },
});

export default ReadyOrdersScreen;
