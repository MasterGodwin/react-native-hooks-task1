// 6. Handling Async Data (mock data)
// Question: Create a mock leaderboard component. Use a local array of 10 players with scores. Simulate a 2-second “loading” using setTimeout and then display the sorted leaderboard.

import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Leaderboard() {
  const [loading, setLoading] = useState(true);
  const [players, setPlayers] = useState([]);
  const router = useRouter();

  // Mock data
  const mockPlayers = [
    { id: "1", name: "Player 1", score: 90 },
    { id: "2", name: "Player 2", score: 120 },
    { id: "3", name: "Player 3", score: 60 },
    { id: "4", name: "Player 4", score: 150 },
    { id: "5", name: "Player 5", score: 110 },
    { id: "6", name: "Player 6", score: 70 },
    { id: "7", name: "Player 7", score: 130 },
    { id: "8", name: "Player 8", score: 95 },
    { id: "9", name: "Player 9", score: 80 },
    { id: "10", name: "Player 10", score: 140 },
  ];

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      const sorted = [...mockPlayers].sort((a, b) => b.score - a.score);
      setPlayers(sorted);
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="blue" />
        <Text style={styles.loadingText}>Loading Leaderboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Leaderboard</Text>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.playerItem}>
            <Text style={styles.rank}>#{index + 1}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.score}>{item.score}</Text>
          </View>
        )}
      />

        {/* Back Button */}
        <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/ContextApi")}
        >
        <Text style={styles.buttonText}>Back Page</Text>
        </TouchableOpacity>
        
        {/* Next Button */}
        <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/LocalStorage")}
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
    backgroundColor: "#f2f2f2",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "gray",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  playerItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
    width: "100%",
    elevation: 2,
  },
  rank: {
    fontWeight: "bold",
    color: "blue",
  },
  name: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  score: {
    fontWeight: "bold",
    color: "green",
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
});
