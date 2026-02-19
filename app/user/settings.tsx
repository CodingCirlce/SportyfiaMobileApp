// app/settings.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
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

type SettingsItem = {
  id: string;
  label: string;
  route: string;
  iconFamily: "Feather" | "Material";
  iconName: string;
  iconBg: string;
};

const SETTINGS_ITEMS: SettingsItem[] = [
  {
    id: "account",
    label: "Account Settings",
    route: "/users/account-settings",
    iconFamily: "Feather",
    iconName: "user",
    iconBg: "#FFE9EF",
  },
  {
    id: "bookings",
    label: "My Bookings",
    route: "/users/my-bookings",
    iconFamily: "Feather",
    iconName: "calendar",
    iconBg: "#FFEEDB",
  },
  {
    id: "wallet",
    label: "My Wallet",
    route: "/user/wallet",
    iconFamily: "Feather",
    iconName: "credit-card",
    iconBg: "#FFF7D9",
  },
  {
    id: "privacy",
    label: "Privacy & Visibility",
    route: "/users/privacy-visibility",
    iconFamily: "Feather",
    iconName: "lock",
    iconBg: "#F0EBFF",
  },
  {
    id: "security",
    label: "Verification & Security",
    route: "/users/verification-security",
    iconFamily: "Feather",
    iconName: "shield",
    iconBg: "#E7F7EC",
  },
  {
    id: "preferences",
    label: "App Preferences",
    route: "/users/app-preferences",
    iconFamily: "Feather",
    iconName: "settings",
    iconBg: "#F4F4F6",
  },
  {
    id: "help",
    label: "Help & Support",
    route: "/users/help-support",
    iconFamily: "Material",
    iconName: "help-circle-outline",
    iconBg: "#EAF4FF",
  },
];

const SettingsScreen: React.FC = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleItemPress = (item: SettingsItem) => {
    router.push(item.route);
  };

  const handleLogout = () => {
    // TODO: clear auth data here
    router.replace("/auth/sign-in");
  };

  const renderIcon = (item: SettingsItem) => {
    const size = 18;
    const color = "#FF5757";

    if (item.iconFamily === "Material") {
      return (
        <MaterialCommunityIcons name={item.iconName as any} size={size} color={color} />
      );
    }
    return <Feather name={item.iconName as any} size={size} color={color} />;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Feather name="arrow-left" size={20} color="#111111" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Your app controls</Text>
        </View>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {SETTINGS_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handleItemPress(item)}
          >
            <View style={styles.cardLeft}>
              <View style={[styles.iconCircle, { backgroundColor: item.iconBg }]}>
                {renderIcon(item)}
              </View>
              <Text style={styles.cardLabel}>{item.label}</Text>
            </View>
            <Feather name="chevron-down" size={18} color="#C0C0C0" />
          </TouchableOpacity>
        ))}

        {/* Log Out button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: { flex: 1 },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111111",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#999999",
    marginTop: 2,
  },
  card: {
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  cardLabel: { fontSize: 14, color: "#111111" },
  logoutButton: {
    marginTop: 32,
    borderRadius: 24,
    backgroundColor: "#FF5757",
    paddingVertical: 14,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
