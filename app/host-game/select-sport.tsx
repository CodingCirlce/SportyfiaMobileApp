import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type SportOption = {
  id: string;
  label: string;
  emoji: string;
};

const SPORTS: SportOption[] = [
  { id: "Football", label: "Football", emoji: "⚽" },
  { id: "Cricket", label: "Cricket", emoji: "🏏" },
  { id: "Badminton", label: "Badminton", emoji: "🏸" },
  { id: "Basketball", label: "Basketball", emoji: "🏀" },
  { id: "Tennis", label: "Tennis", emoji: "🎾" },
  { id: "Volleyball", label: "Volleyball", emoji: "🏐" },
  { id: "Table Tennis", label: "Table Tennis", emoji: "🏓" },
  { id: "Squash", label: "Squash", emoji: "🎾" },
  { id: "Swimming", label: "Swimming", emoji: "🏊‍♂️" },
  { id: "Gym/Fitness", label: "Gym/Fitness", emoji: "💪" },
  { id: "Yoga", label: "Yoga", emoji: "🧘‍♂️" },
  { id: "Boxing", label: "Boxing", emoji: "🥊" },
  { id: "Cycling", label: "Cycling", emoji: "🚴‍♂️" },
  { id: "Running", label: "Running", emoji: "🏃‍♂️" },
  { id: "Golf", label: "Golf", emoji: "⛳" },
  { id: "Hockey", label: "Hockey", emoji: "🏑" },
];

const SelectSportScreen: React.FC = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleSelect = (sport: SportOption) => {
    router.replace({
      pathname: "/tabs/host-game",
      params: { sport: sport.label },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Select Sport</Text>
        <TouchableOpacity onPress={handleBack} style={styles.headerBack}>
          <Feather name="arrow-left" size={20} color="#111111" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {SPORTS.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.sportCard}
              onPress={() => handleSelect(s)}
            >
              <Text style={styles.sportEmoji}>{s.emoji}</Text>
              <Text style={styles.sportLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SelectSportScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { padding: 16 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#111111" },
  headerBack: {
    position: "absolute",
    right: 16,
    top: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  sportCard: {
    width: "30%",
    aspectRatio: 0.85,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  sportEmoji: { fontSize: 26, marginBottom: 6 },
  sportLabel: { fontSize: 12, color: "#111111", textAlign: "center" },
});
