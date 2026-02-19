// app/auth/sign-in.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SignInScreen: React.FC = () => {
  const router = useRouter();
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  // TODO: replace these with real API calls later
  const handleEmailSignIn = async () => {
    try {
      setLoadingEmail(true);
      // Example placeholder: call your backend login endpoint here
      // const res = await authApi.signInWithEmail({ email, password });
      await new Promise((resolve) => setTimeout(resolve, 800)); // fake delay
      Alert.alert("Sign In", "Email sign in not wired yet.");
      // After real login succeeds:
      // router.replace("/(app)/home");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoadingGoogle(true);
      // TODO: integrate Google Sign-In (Expo AuthSession or Firebase, etc.)
      // const googleUser = await googleAuth.signIn();
      // await authApi.exchangeGoogleToken(googleUser.idToken);
      await new Promise((resolve) => setTimeout(resolve, 800)); // fake delay
      Alert.alert("Google", "Google sign in not wired yet.");
      // router.replace("/(app)/home");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Google sign in failed.");
    } finally {
      setLoadingGoogle(false);
    }
  };

  const goToSignUp = () => {
    // later create app/auth/sign-up.tsx and navigate there
    router.push("/auth/sign-up");
  };

  return (
    <View style={styles.container}>
      {/* Top red header with illustration */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Let&apos;s Get Started!</Text>
        <Image
          source={require("../../assets/images/SignIn Screen Image.png")}
          // or: require("../../assets/images/SignIn-Screen-Image.jpg")
          style={styles.heroImage}
          resizeMode="contain"
        />
      </View>

      {/* Body copy */}
      <View style={styles.content}>
        <Text style={styles.mainTitle}>
          Play. Connect. <Text style={styles.mainTitleAccent}>Win.</Text>
        </Text>
        <Text style={styles.subTitle}>
          Your all-in-one sports booking and community app.
        </Text>

        {/* Sign In button */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleEmailSignIn}
          disabled={loadingEmail}
        >
          <Text style={styles.primaryButtonText}>
            {loadingEmail ? "Signing In..." : "Sign In"}
          </Text>
        </TouchableOpacity>

        {/* Google button */}
        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleSignIn}
          disabled={loadingGoogle}
        >
          {/* Simple Google logo circle placeholder; replace with real icon later */}
          <View style={styles.googleIcon} />
          <Text style={styles.googleButtonText}>
            {loadingGoogle ? "Connecting..." : "Continue with Google"}
          </Text>
        </TouchableOpacity>

        {/* Footer link */}
        <Text style={styles.footerText}>
          Don&apos;t have account?{" "}
          <Text style={styles.footerLink} onPress={goToSignUp}>
            Sign Up
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    backgroundColor: "#FF5757",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  heroImage: {
    width: "100%",
    height: 180,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0B1E39",
    marginBottom: 6,
  },
  mainTitleAccent: {
    color: "#FF4F4F",
  },
  subTitle: {
    fontSize: 14,
    color: "#7A7A7A",
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: "#FF5757",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  googleIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    marginRight: 12,
  },
  googleButtonText: {
    fontSize: 15,
    color: "#111111",
    fontWeight: "500",
  },
  footerText: {
    textAlign: "center",
    color: "#7A7A7A",
    fontSize: 13,
  },
  footerLink: {
    color: "#FF4F4F",
    fontWeight: "600",
  },
});
