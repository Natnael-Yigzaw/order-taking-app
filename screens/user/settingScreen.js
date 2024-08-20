import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  BackHandler,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../../components/header/Header";
import DropDownPicker from "react-native-dropdown-picker";

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    { label: "English", value: "en" },
    { label: "Amharic", value: "am" },
  ]);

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
    <View style={styles.container}>
      <SafeAreaView style={styles.header}>
        <Header title="Setting" arrow={true} />
      </SafeAreaView>
      <View style={styles.content}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Change Password</Text>
            <Text style={styles.trailingIcon}>{">"}</Text>
          </TouchableOpacity>
          <View style={styles.dropdownContainer}>
            <Text style={[styles.settingLabel, styles.leftLabel]}>
              Language
            </Text>
            <DropDownPicker
              open={open}
              value={value}
              items={items}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setItems}
              style={styles.dropdown}
              containerStyle={styles.dropdownContainer}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    backgroundColor: "#1A3B5D",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    elevation: 3,
  },
  settingItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  settingLabel: {
    fontSize: 16,
    marginBottom: 5,
  },
  leftLabel: {
    marginRight: "60%",
  },
  dropdown: {
    backgroundColor: "#fafafa",
    borderColor: "#fafafa",
  },
  dropdownContainer: {
    marginTop: 5,
    marginBottom: 5,
    flexDirection: "row",
    alignItems: "center",
    width: "60%",
  },
  trailingIcon: {
    fontSize: 16,
    marginRight: 20,
  },
});

export default SettingsScreen;
