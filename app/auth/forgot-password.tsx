// app/auth/forgot-password.tsx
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

const ForgotPasswordScreen: React.FC = () => {
  const router = useRouter();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // TODO: replace with real backend call to send reset link / OTP
  const handleSubmit = async () => {
    if (!emailOrPhone) {
      Alert.alert("Missing info", "Please enter your email or phone number.");
      return;
    }

    try {
      setSubmitting(true);
      // await authApi.requestPasswordReset({ emailOrPhone });
      await new Promise((resolve) => setTimeout(resolve, 900)); // fake delay
      Alert.alert(
        "Forgot Password",
        "Reset instructions flow not connected to backend yet."
      );
      // Later you might navigate to a verify-code screen instead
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
        <Text style={styles.title}>Forgot Password</Text>

        <Text style={styles.subtitle}>
          It was popularised in the 1960s with the release of Letraset sheets
          containing Lorem Ipsum.
        </Text>

        {/* Email / Phone */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Email/Phone Number"
            placeholderTextColor="#A9A9A9"
            value={emailOrPhone}
            onChangeText={setEmailOrPhone}
            keyboardType="email-address"
          />
        </View>

        {/* Sign In / Submit button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitText}>
            {submitting ? "Sending..." : "Sign In"}
          </Text>
        </TouchableOpacity>

        {/* Bottom pager dots */}
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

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
    marginBottom: 22,
  },
  input: {
    height: 52,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#222222",
  },
  submitButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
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
    marginTop: 8,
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
