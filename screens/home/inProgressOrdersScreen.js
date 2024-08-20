import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import orderImg from "../../assets/images/order-img2.png";

const InProgressOrdersScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.centeredContent}>
        <Image style={styles.image} source={orderImg} />
        <Text style={styles.text}>No Orders are currently in progress.</Text>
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
    width: 100,
    height: 100,
  },
  text: {
    fontSize: 14,
    color: "rgba(0, 0, 0, 0.5)",
    marginTop: 10,
    fontFamily: "Roboto",
  },
});

export default InProgressOrdersScreen;
