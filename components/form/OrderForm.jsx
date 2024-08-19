import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Modal,
} from "react-native";
import { Calendar } from "react-native-ethiopian-calendar";
import { Picker } from "@react-native-picker/picker";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";

const OrderForm = () => {
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [type, setType] = useState("Sale");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [paidMoney, setPaidMoney] = useState("");
  const [remainingMoney, setRemainingMoney] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [image, setImage] = useState(null);
  const [mode, setMode] = useState("EC");
  const [locale, setLocale] = useState("AMH");
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  const categories = [
    "Clothing",
    "Electronics",
    "Books",
    "Furniture",
    "Toys",
    "Clothing",
    "Electronics",
    "Books",
    "Furniture",
    "Toys",
  ];

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleDatePress = (date) => {
    const ethiopianDate = date.ethiopian;
    const formattedDate = `${ethiopianDate.date}/${ethiopianDate.month}/${ethiopianDate.year}`;
    setSelectedDate(formattedDate);
    setIsCalendarVisible(false);
  };

  const handleSubmit = () => {
    const orderData = {
      customerName,
      phoneNumber,
      type,
      category: selectedCategory,
      paidMoney,
      remainingMoney,
      deliveryDate: selectedDate,
      image,
    };
    console.log("Order Submitted:", orderData);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Customer Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter customer name"
        value={customerName}
        onChangeText={setCustomerName}
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />

      <Text style={styles.label}>Categories</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedCategory}
          onValueChange={(itemValue, itemIndex) =>
            setSelectedCategory(itemValue)
          }
          style={styles.picker}
        >
          <Picker.Item
            label="Select a category"
            value=""
            style={styles.label}
          />
          {categories.map((category, index) => (
            <Picker.Item key={index} label={category} value={category} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Type</Text>
      <View style={styles.typeContainer}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "Sale" && styles.selectedTypeButton,
          ]}
          onPress={() => setType("Sale")}
        >
          <Text style={styles.typeButtonText}>Sale</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "Rent" && styles.selectedTypeButton,
          ]}
          onPress={() => setType("Rent")}
        >
          <Text style={styles.typeButtonText}>Rent</Text>
        </TouchableOpacity>
      </View>
      <View></View>

      <Text style={styles.label}>Paid Money</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter paid money"
        keyboardType="numeric"
        value={paidMoney}
        onChangeText={setPaidMoney}
      />

      <Text style={styles.label}>Remaining Money</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter remaining money"
        keyboardType="numeric"
        value={remainingMoney}
        onChangeText={setRemainingMoney}
      />

      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
      >
        <TouchableWithoutFeedback onPress={() => setIsCalendarVisible(false)}>
          <View style={styles.modalContainer}>
            <TouchableWithoutFeedback>
              <View style={styles.calendarContainer}>
                <Calendar
                  mode={mode}
                  onDatePress={handleDatePress}
                  onModeChange={(selectedMode) => setMode(selectedMode)}
                  onLanguageChange={(lang) => setLocale(lang)}
                  locale={locale}
                  hideHeaderButtons={true}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      <Text style={styles.label}>Delivery Date</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setIsCalendarVisible(true)}
      >
        <Text style={styles.label}>
          {selectedDate ? selectedDate : "Select a date"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Upload Image</Text>
      <View style={styles.imageButtonContainer}>
        <Ionicons name="image" color="#1A3B5D" size={35} onPress={pickImage} />
        <Ionicons
          name="camera-outline"
          color="#1A3B5D"
          size={35}
          onPress={takePhoto}
        />
      </View>

      {image && (
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="contain"
        />
      )}

      <TouchableOpacity style={styles.actionButton} onPress={handleSubmit}>
        <Text style={styles.actionButtonText}>Create Order</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 15,
    marginBottom: 5,
    color: "rgba(0, 0, 0, 0.7)",
    fontWeight: "400",
    fontFamily: "Montserrat",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#F9F9F9",
    marginBottom: 15,
    fontFamily: "Montserrat_Light",
  },
  typeContainer: {
    marginBottom: 15,
    alignItems: "center",
    flexDirection: "row",
  },
  typeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginRight: 5,
  },
  selectedTypeButton: {
    backgroundColor: "#1A3B5D",
  },
  typeButtonText: {
    fontSize: 16,
    color: "#ccc",
    fontFamily: "Montserrat_Light",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#F9F9F9",
    marginBottom: 15,
  },
  picker: {
    height: 50,
    width: "100%",
    fontFamily: "Montserrat_Light",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  calendarContainer: {
    width: "80%",
  },
  closeButton: {
    backgroundColor: "#1A3B5D",
  },
  imageButtonContainer: {
    flexDirection: "row",
    justifyContent: "start",
    gap: 10,
    marginBottom: 15,
  },
  image: {
    width: 170,
    height: 120,
    marginBottom: 10,
    alignSelf: "left",
  },
  actionButton: {
    backgroundColor: "#1A3B5D",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  actionButtonText: {
    color: "white",
    fontSize: 15,
    fontFamily: "Poppins",
  },
});

export default OrderForm;
