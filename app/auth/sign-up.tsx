// app/auth/sign-up.tsx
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

const SignUpScreen: React.FC = () => {
  const router = useRouter();

  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // TODO: replace with real backend call later
  const handleCreateAccount = async () => {
    if (!acceptedTerms) {
      Alert.alert("Terms", "Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    if (!name || !emailOrPhone || !password || !confirmPassword) {
      Alert.alert("Missing info", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password", "Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      // Example placeholder for your backend signup API:
      // await authApi.signUp({ name, emailOrPhone, password });
      await new Promise((resolve) => setTimeout(resolve, 900));
      Alert.alert("Account", "Account creation not wired to backend yet.");
      // On success later:
      // router.replace("/auth/sign-in");
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFacebookSignUp = () => {
    // TODO: integrate Facebook auth (optional)
    Alert.alert("Facebook", "Facebook sign up not implemented yet.");
  };

  const handleGoogleSignUp = () => {
    // TODO: integrate Google auth here
    Alert.alert("Google", "Google sign up not implemented yet.");
  };

  const goBack = () => {
    router.back();
  };

  const goToSignIn = () => {
    router.replace("/auth/sign-in");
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
        <Text style={styles.title}>Sign Up</Text>

        <Text style={styles.subtitle}>
          It was popularised in the 1960s with the release of Letraset sheets
          containing Lorem Ipsum.
        </Text>

        {/* Name */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#A9A9A9"
            value={name}
            onChangeText={setName}
          />
        </View>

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
            <Text style={styles.eyeText}>{showConfirmPassword ? "🙈" : "👁"}</Text>
          </TouchableOpacity>
        </View>

        {/* Terms checkbox */}
        <View style={styles.termsRow}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setAcceptedTerms((prev) => !prev)}
          >
            {acceptedTerms && <View style={styles.checkboxInner} />}
          </TouchableOpacity>

          <Text style={styles.termsText}>
            I&apos;m agree to The{" "}
            <Text style={styles.termsLink}>Tarms of Service</Text> and{" "}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>

        {/* Divider with OR */}
        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>Or</Text>
          <View style={styles.orLine} />
        </View>

        {/* Social buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity
            style={[styles.socialButton, styles.facebookButton]}
            onPress={handleFacebookSignUp}
          >
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialButton, styles.googleButtonBox]}
            onPress={handleGoogleSignUp}
          >
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
        </View>

        {/* Create Account */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateAccount}
          disabled={submitting}
        >
          <Text style={styles.createButtonText}>
            {submitting ? "Creating..." : "Creat Account"}
          </Text>
        </TouchableOpacity>

        {/* Bottom text */}
        <Text style={styles.bottomText}>
          Do you have account?{" "}
          <Text style={styles.bottomLink} onPress={goToSignIn}>
            Sign In
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUpScreen;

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
    paddingBottom: 32,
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
    marginBottom: 24,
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
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 4,
    marginBottom: 18,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    marginTop: 2,
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: "#FF5757",
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: "#7A7A7A",
  },
  termsLink: {
    color: "#FF5757",
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E5E5",
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 13,
    color: "#7A7A7A",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  socialButton: {
    flex: 0.48,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  facebookButton: {},
  googleButtonBox: {},
  socialText: {
    fontSize: 14,
    color: "#1F1F1F",
  },
  createButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomText: {
    textAlign: "center",
    fontSize: 13,
    color: "#000000",
  },
  bottomLink: {
    color: "#FF5757",
    fontWeight: "600",
  },
});
