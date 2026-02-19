// app/auth/sign-in.tsx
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
import { useRouter } from "expo-router";

const SignInScreen: React.FC = () => {
  const router = useRouter();

  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // TODO: plug in real backend auth here
  const handleSignIn = async () => {
    if (!emailOrPhone || !password) {
      Alert.alert("Missing info", "Please enter your email/phone and password.");
      return;
    }

    try {
      setSubmitting(true);
      // await authApi.signIn({ emailOrPhone, password, rememberMe });
      await new Promise((resolve) => setTimeout(resolve, 900)); // fake delay
      Alert.alert("Sign In", "Sign in not connected to backend yet.");
      // On success later: router.replace("/(app)/home");
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFacebook = () => {
    // TODO: integrate Facebook auth
    Alert.alert("Facebook", "Facebook sign in not implemented yet.");
  };

  const handleGoogle = () => {
    // TODO: integrate Google auth
    Alert.alert("Google", "Google sign in not implemented yet.");
  };

  const goBack = () => {
    router.back();
  };

  const goToSignUp = () => {
    router.replace("/auth/sign-up");
  };

  const handleForgotPassword = () => {
    // TODO: navigate to forgot-password screen when created
   router.replace("/auth/forgot-password");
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
        <Text style={styles.title}>Sign In</Text>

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

        {/* Remember + Forgot */}
        <View style={styles.rememberRow}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setRememberMe((prev) => !prev)}
          >
            {rememberMe && <View style={styles.checkboxInner} />}
          </TouchableOpacity>

          <Text style={styles.rememberText}>Remember Me</Text>

          <TouchableOpacity
            style={styles.forgotButton}
            onPress={handleForgotPassword}
          >
            <Text style={styles.forgotText}>Forget Password?</Text>
          </TouchableOpacity>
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
            onPress={handleFacebook}
          >
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialButton, styles.googleButtonBox]}
            onPress={handleGoogle}
          >
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
        </View>

        {/* Big bottom Sign In */}
        <View style={styles.bottomButtonWrapper}>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={handleSignIn}
            disabled={submitting}
          >
            <Text style={styles.signInText}>
              {submitting ? "Signing In..." : "Sign In"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom text */}
        <Text style={styles.bottomText}>
          Don&apos;t have account?{" "}
          <Text style={styles.bottomLink} onPress={goToSignUp}>
            Sign Up
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignInScreen;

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
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 24,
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
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: "#FF5757",
  },
  rememberText: {
    fontSize: 12,
    color: "#7A7A7A",
  },
  forgotButton: {
    marginLeft: "auto",
  },
  forgotText: {
    fontSize: 12,
    color: "#7A7A7A",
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
    marginBottom: 40,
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
  bottomButtonWrapper: {
    marginBottom: 20,
    marginTop: 40,
  },
  signInButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
  },
  signInText: {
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
