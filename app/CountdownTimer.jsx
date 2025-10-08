import { useRouter } from "expo-router"; // ✅ import router
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CountdownTimer() {
  const [count, setCount] = useState(2);
  const router = useRouter(); // ✅ initialize router

   

  return (
    <View style={styles.container}>
      { 
        <>
          {/* <Text style={styles.timeUp}>Time's up!</Text> */}
          <TouchableOpacity style={styles.button} onPress={() => setCount(count - 1)}>
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
          (
            <Text style={styles.counter}>{count}</Text>
          )
          <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </>
      }

      {/* ✅ Redirect Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/ColorChanger")} // go to BoxRow page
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
    backgroundColor: "#fff",
    padding: 20,
  },
  counter: {
    fontSize: 48,
    fontWeight: "700",
    color: "#007AFF",
  },
  timeUp: {
    fontSize: 36,
    fontWeight: "700",
    color: "red",
    marginBottom: 20,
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
