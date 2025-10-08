// 7. Local Storage (AsyncStorage)
// Question: Build a daily checklist app (like “Drink Water”, “Exercise”, “Read”). Save the completed tasks in AsyncStorage. When the app reloads, show which tasks were already completed.

import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const TASKS = ["Drink Water", "Exercise", "Read"];

export default function DailyChecklist() {
  const [completed, setCompleted] = useState({});
  const router = useRouter();

  // Load saved tasks from storage
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const saved = await AsyncStorage.getItem("completedTasks");
        if (saved) {
          setCompleted(JSON.parse(saved));
        }
      } catch (e) {
        console.error("Failed to load tasks", e);
      }
    };
    loadTasks();
  }, []);

  // Save tasks whenever updated
  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem("completedTasks", JSON.stringify(completed));
      } catch (e) {
        console.error("Failed to save tasks", e);
      }
    };
    saveTasks();
  }, [completed]);

  // Toggle completion
  const toggleTask = (task) => {
    setCompleted((prev) => ({
      ...prev,
      [task]: !prev[task],
    }));
  };

  // Render each task
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.task, completed[item] && styles.completedTask]}
      onPress={() => toggleTask(item)}
    >
      <Text style={[styles.taskText, completed[item] && styles.completedText]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Checklist</Text>

      <FlatList
        data={TASKS}
        keyExtractor={(item) => item}
        renderItem={renderItem}
      />

      {/* Back Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/HandlingAsyncData")}
      >
        <Text style={styles.buttonText}>Back Page</Text>
      </TouchableOpacity>
      {/* Next Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/OnOff")}
      ></TouchableOpacity>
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
  task: {
    width: "90%",
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
  },
  completedTask: {
    backgroundColor: "#4CAF50",
  },
  taskText: {
    fontSize: 18,
    color: "#333",
  },
  completedText: {
    color: "#fff",
    fontWeight: "600",
    textDecorationLine: "line-through",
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
