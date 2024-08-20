import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const TABS = [
  { name: "Home", icon: "home", label: "Home" },
  { name: "Setting", icon: "settings-outline", label: "Setting" },
];

const Navbar = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    const tab = TABS.findIndex((tab) => tab.name === route.name);
    if (tab !== -1) setSelectedTab(tab);
  }, [route.name]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("state", () => {
      const tab = TABS.findIndex((tab) => tab.name === route.name);
      if (tab !== -1) setSelectedTab(tab);
    });
    return unsubscribe;
  }, [navigation, route.name]);

  const handleTabPress = (index) => {
    setSelectedTab(index);
    navigation.navigate(TABS[index].name);
  };

  return (
    <View style={styles.container}>
      {TABS.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={styles.tab}
          onPress={() => handleTabPress(index)}
        >
          <Ionicons
            name={tab.icon}
            style={[styles.icon, selectedTab === index && styles.activeIcon]}
          />
          <Text
            style={[
              styles.tabText,
              selectedTab === index && styles.activeTabText,
            ]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
      <View style={[styles.underline, { left: `${selectedTab * 50}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopColor: "#ddd",
    backgroundColor: "#F9F9F9",
    paddingVertical: 10,
    position: "relative",
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  tabText: {
    fontSize: 12,
    color: "rgba(0, 0, 0, 0.5)",
    fontFamily: "Montserrat_Light",
  },
  activeTabText: {
    color: "#1A3B5D",
  },
  icon: {
    color: "rgba(0, 0, 0, 0.5)",
    fontSize: 24,
    marginBottom: 5,
  },
  activeIcon: {
    color: "#1A3B5D",
  },
  underline: {
    position: "absolute",
    top: -2,
    height: 2,
    width: "50%",
    backgroundColor: "#1A3B5D",
  },
});

export default Navbar;
