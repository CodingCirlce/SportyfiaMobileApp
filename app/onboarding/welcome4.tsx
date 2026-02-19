// app/onboarding/screen4.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const OnboardingScreen4: React.FC = () => {
  const router = useRouter();

  const goToAuth = () => {
    // Final destination after onboarding: adjust to "/login" or "/home"
    router.replace("/auth/sign-in");
  };

  return (
    <View style={styles.container}>
      {/* (Optional) You can add Skip here if you want the same as previous screens */}
      {/* Illustration */}
      <Image
        source={require("../../assets/images/WelcomeScreen4.png")}
        // or: require("../../assets/images/rafiki.jpg")
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>
        Play More. Earn <Text style={styles.titleAccent}>Rewards.</Text>
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Gain loyalty points, unlock badges, climb leaderboards, and get
        exclusive offers as you play.
      </Text>

      {/* Get Started Button */}
      <TouchableOpacity style={styles.nextButton} onPress={goToAuth}>
        <Text style={styles.nextText}>Get Started</Text>
      </TouchableOpacity>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={[styles.dot, styles.activeDot]} />
      </View>
    </View>
  );
};

export default OnboardingScreen4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    alignItems: "center",
    paddingTop: 40,
  },
  image: {
    width: "95%",
    height: 260,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 30,
    color: "#0B1E39",
  },
  titleAccent: {
    color: "#FF4F4F",
  },
  subtitle: {
    textAlign: "center",
    color: "#6E6E6E",
    fontSize: 14,
    marginTop: 12,
    paddingHorizontal: 15,
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: "#FF5757",
    width: "90%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 40,
  },
  nextText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 25,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: "#D9D9D9",
    borderRadius: 50,
  },
  activeDot: {
    backgroundColor: "#FF4F4F",
    width: 10,
    height: 10,
  },
});
