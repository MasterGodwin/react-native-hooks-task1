// 3. useMemo
// Question: You have a large array of numbers from 1–1000. Display the maximum even number. Use useMemo to ensure the calculation only happens when the array changes.

import React, { useMemo } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function MaxEvenNumber() {
  const router = useRouter();

  // Generate large array
  const numbers = Array.from({ length: 1000 }, (_, i) => i + 1);

  // useMemo for expensive calculation
  const maxEven = useMemo(() => {
    console.log("Calculating maximum even number...");
    return Math.max(...numbers.filter((num) => num % 2 === 0));
  }, [numbers]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>useMemo Example</Text>
      <Text style={styles.result}>Max Even Number: {maxEven}</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/ColorChanger")}
      >
        <Text style={styles.buttonText}>Back Page</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/useCallback")}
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
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  result: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 30,
  },
  button: {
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
});