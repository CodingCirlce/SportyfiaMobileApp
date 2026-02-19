// app/auth/enter-otp.tsx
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

const OTP_LENGTH = 5;

const EnterOTPScreen: React.FC = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const handleChange = (value: string) => {
    // allow only digits, max OTP_LENGTH
    const cleaned = value.replace(/\D/g, "").slice(0, OTP_LENGTH);
    setOtp(cleaned);
  };

  // TODO: integrate real OTP verification with backend
  const handleResetPassword = async () => {
    if (otp.length !== OTP_LENGTH) {
      Alert.alert("Invalid OTP", `Please enter the ${OTP_LENGTH}-digit code.`);
      return;
    }

    try {
      // await authApi.verifyOtp({ otp });
      await new Promise((resolve) => setTimeout(resolve, 900)); // fake delay
      Alert.alert("OTP", "Verification not connected to backend yet.");
      // Later: router.replace("/auth/reset-password") or main app
    } catch (error) {
      Alert.alert("Error", "Invalid OTP. Please try again.");
    }
  };

  const handleResend = () => {
    // TODO: call backend to resend OTP
    Alert.alert("OTP", "Resend OTP not implemented yet.");
  };

  const goBack = () => {
    router.back();
  };

  // Create an array of boxes from current otp string
  const digits = otp.split("");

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
        <Text style={styles.title}>Enter OTP</Text>

        <Text style={styles.subtitle}>
          Enter the OTP code we just sent{"\n"}
          you on your registered Email/Phone number
        </Text>

        {/* Hidden text input to actually capture OTP */}
        <TextInput
          value={otp}
          onChangeText={handleChange}
          keyboardType="number-pad"
          maxLength={OTP_LENGTH}
          style={styles.hiddenInput}
          autoFocus
        />

        {/* Visible OTP boxes */}
        <TouchableOpacity
          activeOpacity={1}
          style={styles.otpRow}
          onPress={() => {
            // focus hidden input when tapping the boxes
          }}
        >
          {Array.from({ length: OTP_LENGTH }).map((_, index) => (
            <View key={index} style={styles.otpBox}>
              <Text style={styles.otpDigit}>{digits[index] || ""}</Text>
            </View>
          ))}
        </TouchableOpacity>

        {/* Reset Password button */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleResetPassword}
        >
          <Text style={styles.resetText}>Reset Password</Text>
        </TouchableOpacity>

        {/* Resend text */}
        <Text style={styles.resendText}>
          Didn&apos;t get OTP?{" "}
          <Text style={styles.resendLink} onPress={handleResend}>
            Resend OTP
          </Text>
        </Text>

        {/* Bottom pager dots */}
        <View style={styles.dotsContainer}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EnterOTPScreen;

const BOX_SIZE = 54;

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
  hiddenInput: {
    position: "absolute",
    opacity: 0,
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 6,
    marginBottom: 30,
  },
  otpBox: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: 12,
    backgroundColor: "#FEECEC",
    justifyContent: "center",
    alignItems: "center",
  },
  otpDigit: {
    fontSize: 20,
    fontWeight: "600",
    color: "#222222",
  },
  resetButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  resetText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  resendText: {
    textAlign: "center",
    fontSize: 13,
    color: "#7A7A7A",
    marginBottom: 32,
  },
  resendLink: {
    color: "#FF5757",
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
