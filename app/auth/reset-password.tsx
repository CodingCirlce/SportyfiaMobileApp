// app/auth/reset-password.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const ResetPasswordScreen: React.FC = () => {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // TODO: integrate with real backend reset-password endpoint
  const handleSubmit = async () => {
    if (!password || !confirmPassword) {
      Alert.alert("Missing info", "Please fill both password fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password", "Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      // await authApi.resetPassword({ password });
      await new Promise((resolve) => setTimeout(resolve, 1000)); // fake delay
      Alert.alert("Success", "Password reset flow not wired to backend yet.");
      // Later: router.replace("/auth/sign-in");
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const goBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back arrow */}
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        {/* Title + description */}
        <Text style={styles.title}>Reset Password</Text>

        <Text style={styles.subtitle}>
          It was popularised in the 1960s with the release of Letraset sheets
          containing Lorem Ipsum.
        </Text>

        {/* Password */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#A9A9A9"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword((prev) => !prev)}
          >
            <Text style={styles.eyeText}>{showPassword ? "🙈" : "👁"}</Text>
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#A9A9A9"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowConfirmPassword((prev) => !prev)}
          >
            <Text style={styles.eyeText}>
              {showConfirmPassword ? "🙈" : "👁"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submitting button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitText}>
            {submitting ? "Submitting..." : "Submitting..."}
          </Text>
        </TouchableOpacity>

        {/* Bottom pager dots */}
        <View style={styles.dotsContainer}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ResetPasswordScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 40,
  },
  backButton: {
    marginTop: 8,
    marginBottom: 12,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 22,
    color: "#FF5757",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FF5757",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: "#7A7A7A",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 32,
  },
  inputWrapper: {
    position: "relative",
    marginBottom: 14,
  },
  input: {
    height: 52,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#222222",
  },
  eyeButton: {
    position: "absolute",
    right: 14,
    top: 12,
    height: 28,
    width: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  eyeText: {
    fontSize: 16,
  },
  submitButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
    marginBottom: 40,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  dot: {
    width: 16,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#FFE1E1",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#FF5757",
  },
});
