// 2. useRef
// Question: Build a color changer input field. When the user types a color name and clicks a “Change Background” button, the page background changes to that color. Use useRef to access the input value without using useState.

import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ColorChanger() {
  const inputRef = useRef(""); // store input text directly
  const [bgColor, setBgColor] = useState("#fff"); 
  const router = useRouter();

  const handleChangeColor = () => {
    const color = inputRef.current || "#ffffffff"; // get latest value
    setBgColor(color);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.title}>Type a Color</Text>

      <TextInput
        placeholder="Enter color (e.g., red, blue, green)"
        style={styles.input}
        onChangeText={(text) => (inputRef.current = text)} // update ref value
      />

      <TouchableOpacity style={styles.button} onPress={handleChangeColor}>
        <Text style={styles.buttonText}>Change Background</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/CountdownTimer")}
      >
        <Text style={styles.buttonText}>Back Page</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/EvenNumber")}
      >
        <Text style={styles.buttonText}>Next Page</Text>
      </TouchableOpacity>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "600",
  },
  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});