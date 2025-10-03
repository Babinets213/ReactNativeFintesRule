import React, { useContext, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import FitnessCards from "../components/FitnessCards";
import { FitnessItems } from "../Context";

const HomeScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const { calories, minutes, workout } = useContext(FitnessItems);

  const stats = [
    { label: "KCAL", value: calories.toFixed(2) },
    { label: "WORKOUTS", value: workout },
    { label: "MINUTES", value: minutes },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={styles.header}>
        {/* Top Row */}
        <View style={styles.topRow}>
          <Text style={styles.headerTitle}>SIX PACK IN 30 DAYS</Text>

          {/* Dark Mode Toggle */}
          <TouchableOpacity onPress={() => setDarkMode(!darkMode)}>
            <Ionicons
              name={darkMode ? "sunny" : "moon"}
              size={24}
              color="white"
            />
          </TouchableOpacity>
        </View>

        {/* Stats Cards Row */}
        <View style={styles.statsRow}>
          {stats.map((item, index) => (
            <View key={index} style={styles.shadowCard}>
              <Text style={styles.cardValue}>{item.value}</Text>
              <Text style={styles.cardLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Fitness Cards */}
      <FitnessCards />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  header: {
    backgroundColor: "#000000d7",
    paddingTop: 40,
    paddingHorizontal: 20,
    height: 160,
    width: "100%",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 50,
  },
  headerTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  shadowCard: {
    backgroundColor: "#fff",
    width: "32%",
    height: 80,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardValue: {
    fontWeight: "bold",
    fontSize: 18,
  },
  cardLabel: {
    fontSize: 12,
    color: "#444",
  },
});
