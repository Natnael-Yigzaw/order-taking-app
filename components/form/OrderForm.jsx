import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import { Calendar } from "react-native-ethiopian-calendar";
import * as ImagePicker from "expo-image-picker";

const OrderForm = () => {
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [paidMoney, setPaidMoney] = useState("");
  const [remainingMoney, setRemainingMoney] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [image, setImage] = useState(null);
  const [mode, setMode] = useState("EC");
  const [locale, setLocale] = useState("AMH");
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  // Open image picker for taking or selecting image
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  // Open camera to take an image
  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  // Submit handler
  const handleSubmit = () => {
    const orderData = {
      customerName,
      phoneNumber,
      paidMoney,
      remainingMoney,
      deliveryDate: selectedDate.toLocaleDateString(),
      image,
    };

    // Here you can send orderData to your backend or state management
    console.log("Order Submitted:", orderData);
  };

  // Handle Calendar date selection
  const handleDatePress = (date) => {
    setSelectedDate(date);
    setIsCalendarVisible(false); // Hide calendar after selecting the date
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

      <Text style={styles.label}>Delivery Date</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setIsCalendarVisible(true)}
      >
        <Text style={styles.dateText}>
          {selectedDate ? selectedDate.toLocaleDateString() : "Select a date"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Upload Image</Text>
      <View style={styles.imageButtonContainer}>
        <Button title="Pick Image" onPress={pickImage} />
        <Button title="Take Photo" onPress={takePhoto} />
      </View>

      {image && <Image source={{ uri: image }} style={styles.image} />}

      <Button title="Submit Order" onPress={handleSubmit} />

      {/* Calendar Modal */}
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.calendarContainer}>
            <Calendar
              mode={mode}
              onDatePress={handleDatePress}
              onModeChange={(selectedMode) => setMode(selectedMode)}
              onLanguageChange={(lang) => setLocale(lang)}
              locale={locale}
            />
            <Button
              title="Close Calendar"
              onPress={() => setIsCalendarVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  dateText: {
    color: "#333",
  },
  imageButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 10,
    alignSelf: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "90%",
  },
});

export default OrderForm;
