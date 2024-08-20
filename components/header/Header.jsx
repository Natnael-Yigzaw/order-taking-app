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
    gap: 15,
    paddingHorizontal: 15,
    paddingVertical: 20,
    marginTop: 35,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: "Montserrat",
    textAlign: "left",
    color: "#FAFAFA",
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
    fontSize: 10,
  },
  arrowIcon: {
    marginLeft: 10,
    fontSize: 24,
    color: "#FAFAFA",
  },
});

export default Header;
