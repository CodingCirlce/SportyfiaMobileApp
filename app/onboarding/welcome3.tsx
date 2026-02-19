// app/onboarding/screen3.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const OnboardingScreen3: React.FC = () => {
  const router = useRouter();

  const handleSkip = () => {
    // final destination after onboarding (e.g. login or home)
    router.replace("/auth/sign-in");
  };

 const handleNext = () => {
    // later this can go to screen3 or login, for now just log or navigate
     router.push("/onboarding/welcome4");
    //console.log("Next on screen2");
  };

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Illustration */}
      <Image
        source={require("../../assets/images/WelcomeScreen3.png")}
        // or: require("../../assets/images/amico.jpg")
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>
        Host Matches. Invite Players.
        {"\n"}
        <Text style={styles.titleAccent}>Win Big!</Text>
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Create your own games, invite friends or new players, and make every
        weekend a match day.
      </Text>

      {/* Next Button */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
      </View>
    </View>
  );
};

export default OnboardingScreen3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    alignItems: "center",
    paddingTop: 40,
  },
  skipButton: {
    alignSelf: "flex-end",
    backgroundColor: "#FFECEC",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  skipText: {
    color: "#FF6B6B",
    fontWeight: "600",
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
