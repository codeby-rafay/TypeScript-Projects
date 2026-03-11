import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [medName, setMedName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState(""); // "20:30" format

  useEffect(() => {
    askPermissions();
  }, []);

  const askPermissions = async () => {
    if (Device.isDevice) {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Permission required for notifications!");
      }
    }
  };

  const scheduleReminder = async () => {
    if (!medName || !dosage || !time) {
      alert("Please fill all fields");
      return;
    }

    const [hour, minute] = time.split(":").map(Number);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Medication Reminder",
        body: `Time to take ${medName} (${dosage})`,
      },
      trigger: {
        hour,
        minute,
        repeats: true, // daily
      },
    });

    alert("Reminder Scheduled Successfully!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Medication Reminder</Text>

      <TextInput
        style={styles.input}
        placeholder="Medicine Name"
        value={medName}
        onChangeText={setMedName}
      />

      <TextInput
        style={styles.input}
        placeholder="Dosage"
        value={dosage}
        onChangeText={setDosage}
      />

      <TextInput
        style={styles.input}
        placeholder="Time (e.g., 20:30)"
        value={time}
        onChangeText={setTime}
      />

      <Button title="Set Reminder" onPress={scheduleReminder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#333",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
});
