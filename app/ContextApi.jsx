// 5. Context API 
// Question: Build a multi-language app (English / Tamil). Use Context API to store the selected language. All components should display text according to the selected language.

import React, { createContext, useContext, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

// 1. Create Context
const LanguageContext = createContext();

// 2. Provider Component
const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ta" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 3. Custom Hook
const useLanguage = () => useContext(LanguageContext);

// 4. Child Component
const Greeting = () => {
  const { language } = useLanguage();
  return (
    <Text style={styles.greeting}>
      {language === "en" ? "Hello! Welcome!" : "வணக்கம்! வரவேற்கிறோம்!"}
    </Text>
  );
};

// 5. Main App Component
function MultiLanguageApp() {
  const { toggleLanguage, language } = useLanguage();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Greeting />

      {/* Switch Language Button */}
      <TouchableOpacity style={styles.button} onPress={toggleLanguage}>
        <Text style={styles.buttonText}>
          {language === "en" ? "Switch to Tamil" : "ஆங்கிலத்திற்கு மாறு"}
        </Text>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "green", marginTop: 20 }]}
        onPress={() => router.push("/useCallback")}
      >
        <Text style={styles.buttonText}>Back Page</Text>
      </TouchableOpacity>

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "blue", marginTop: 20 }]}
        onPress={() => router.push("/HandlingAsyncData")}
      >
        <Text style={styles.buttonText}>Next Page</Text>
      </TouchableOpacity>
    </View>
  );
}

// Wrap with Provider
export default function AppWrapper() {
  return (
    <LanguageProvider>
      <MultiLanguageApp />
    </LanguageProvider>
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
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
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
