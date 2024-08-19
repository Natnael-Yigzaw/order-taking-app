import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const Header = ({ title, arrow }) => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {arrow && (
        <TouchableOpacity onPress={handleBackPress}>
          <Ionicons name="arrow-back" style={styles.arrowIcon} />
        </TouchableOpacity>
      )}
      <Text style={[styles.title, arrow ? styles.titleWithArrow : null]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginTop: 35,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  titleWithArrow: {
    flex: 1,
    alignItems: "center",
  },
  iconContainer: {
    flexDirection: "row",
  },
  icon: {
    marginLeft: 15,
    fontSize: 20,
  },
  arrowIcon: {
    marginLeft: 10,
    fontSize: 24,
  },
});

export default Header;
