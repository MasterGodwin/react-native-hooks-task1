// 4. useCallback
// Question: Create a text input and a “Submit” button component. Pass a function from parent to child that logs the input value. Use useCallback to prevent the child from re-rendering unnecessarily when unrelated state in the parent changes.

import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Child Component
const SubmitButton = React.memo(({ onSubmit }) => {
  console.log("Child re-rendered!");
  return (
    <TouchableOpacity style={styles.button} onPress={onSubmit}>
      <Text style={styles.buttonText}>Submit</Text>
    </TouchableOpacity>
  );
});

export default function UseCallbackExample() {
  const [input, setInput] = useState("");
  const [count, setCount] = useState(0); // unrelated state
  const router = useRouter();

  // useCallback prevents re-creating function on every render
  const handleSubmit = useCallback(() => {
    console.log("Submitted Value:", input);
  }, [input]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>useCallback Example</Text>

      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Enter text"
        style={styles.input}
      />

      {/* Pass memoized callback to child */}
      <SubmitButton onSubmit={handleSubmit} />

      {/* Unrelated Counter */}
      <Text style={styles.counter}>Counter: {count}</Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "orange" }]}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.buttonText}>Increase Counter</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/EvenNumber")}
      >
        <Text style={styles.buttonText}>Back Page</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/ContextApi")}
      >
        <Text style={styles.buttonText}>Next Page</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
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
    marginVertical: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  counter: {
    fontSize: 18,
    marginVertical: 10,
    fontWeight: "500",
  },
});