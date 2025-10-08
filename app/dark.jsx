import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ThemeChanger() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#333" : "#fff" },
      ]}
    >
      <Text style={{ color: isDark ? "#fff" : "#000", fontSize: 24 }}>
        {isDark ? "Dark Mode " : "Light Mode"}
      </Text>
      <Button
        title={isDark ? "Switch to Light" : "Switch to Dark"}
        onPress={toggleTheme}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
