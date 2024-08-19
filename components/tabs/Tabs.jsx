import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

const Tabs = ({ activeTab, onTabPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 0 && styles.activeTab]}
        onPress={() => onTabPress(0)}
      >
        <Text style={[styles.tabText, activeTab === 0 && styles.activeTabText]}>
          All
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 1 && styles.activeTab]}
        onPress={() => onTabPress(1)}
      >
        <Text style={[styles.tabText, activeTab === 1 && styles.activeTabText]}>
          In Progress
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 2 && styles.activeTab]}
        onPress={() => onTabPress(2)}
      >
        <Text style={[styles.tabText, activeTab === 2 && styles.activeTabText]}>
          Ready
        </Text>
      </TouchableOpacity>
      <View
        style={[
          styles.line,
          { left: activeTab === 0 ? "0%" : activeTab === 1 ? "33%" : "66%" },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F9F9F9",
    position: "relative",
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: "center",
  },
  tabText: {
    color: "rgba(0, 0, 0, 0.5)",
    fontSize: 16,
    fontFamily: "Montserrat_Light",
  },
  activeTabText: {
    color: "#1A3B5D",
  },
  line: {
    position: "absolute",
    bottom: 0,
    height: 2,
    width: "33%",
    backgroundColor: "#1A3B5D",
  },
});

export default Tabs;
