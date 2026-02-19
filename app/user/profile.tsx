// app/profile.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ProfileScreen: React.FC = () => {
  const router = useRouter();

  const handleSettings = () => {
    router.push("/user/settings");
  };

  const handleEditProfile = () => {
    router.push("/user/edit-profile");
  };

  const handleEditAbout = () => {
    router.push("/user/edit-profile");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header block */}
        <View style={styles.headerTop}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>User Profile</Text>
            <TouchableOpacity onPress={handleSettings}>
              <Feather name="settings" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.profileRow}>
            {/* Avatar + camera icon styled like reference */}
            <View>
              <Image
                source={require("../../assets/images/avatar-image.png")}
                style={styles.profileAvatar}
              />
              <View style={styles.avatarCameraBadge}>
                <MaterialCommunityIcons
                  name="camera-outline"
                  size={14}
                  color="#FF5757"
                />
              </View>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Dhanush Kumar</Text>
              <Text style={styles.profilePhone}>+91 70759 97555</Text>
              <Text style={styles.profileMeta}>Male | 24yrs</Text>
            </View>

            <View style={styles.profileRight}>
              {/* Pro pill with white text, subtle background */}
              <View style={styles.proBadge}>
                <MaterialCommunityIcons
                  name="crown-outline"
                  size={13}
                  color="#FFFFFF"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.proBadgeText}>Pro</Text>
              </View>

              <TouchableOpacity
                style={styles.editProfileLink}
                onPress={handleEditProfile}
              >
                <Feather name="edit-3" size={12} color="#FFFFFF" />
                <Text style={styles.editProfileText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Matches / Wins / Points with ball/bat/trophy icons */}
          <View style={styles.smallStatsRow}>
            <View style={styles.smallStatCard}>
              <View style={styles.smallStatIconCircle}>
                <MaterialCommunityIcons
                  name="soccer"
                  size={18}
                  color="#FF5757"
                />
              </View>
              <Text style={styles.smallStatNumber}>42</Text>
              <Text style={styles.smallStatLabel}>Matches</Text>
            </View>

            <View style={styles.smallStatCard}>
              <View style={styles.smallStatIconCircle}>
                <MaterialCommunityIcons
                  name="cricket"
                  size={18}
                  color="#1E8747"
                />
              </View>
              <Text style={styles.smallStatNumber}>28</Text>
              <Text style={styles.smallStatLabel}>Wins</Text>
            </View>

            <View style={styles.smallStatCard}>
              <View style={styles.smallStatIconCircle}>
                <MaterialCommunityIcons
                  name="trophy"
                  size={18}
                  color="#FFB800"
                />
              </View>
              <Text style={styles.smallStatNumber}>1250</Text>
              <Text style={styles.smallStatLabel}>Points</Text>
            </View>
          </View>
        </View>

        {/* About card */}
        <View style={styles.section}>
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>About</Text>
              <TouchableOpacity
                style={styles.editInlineButton}
                onPress={handleEditAbout}
              >
                <Feather name="edit-3" size={13} color="#FF5757" />
                <Text style={styles.sectionEditText}>Edit</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.aboutRow}>
              <View style={styles.verifiedChipPhone}>
                <Feather
                  name="phone-call"
                  size={13}
                  color="#1E8747"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.verifiedTextPhone}>Phone Verified</Text>
              </View>
              <View style={styles.verifiedChipId}>
                <Feather
                  name="shield"
                  size={13}
                  color="#1E5F87"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.verifiedTextId}>ID Verified</Text>
              </View>
            </View>

            <Text style={styles.aboutText}>
              Passionate footballer and cricket enthusiast. Love playing
              competitive matches and meeting new players. Always looking to
              improve my game and learn from others!
            </Text>

            <View style={styles.aboutMetaRow}>
              <Feather name="map-pin" size={14} color="#777777" />
              <Text style={styles.aboutMetaValue}>Bangalore, Karnataka</Text>
            </View>
            <View style={styles.aboutMetaRow}>
              <Feather name="home" size={14} color="#777777" />
              <Text style={styles.aboutMetaValue}>LALU Sports Club</Text>
            </View>

            <View style={styles.aboutMetaRow}>
              <Feather name="grid" size={14} color="#777777" />
              <Text style={styles.aboutMetaValue}>Sports :</Text>
              <View style={styles.sportChipRow}>
                <View style={styles.sportChip}>
                  <Text style={styles.sportChipText}>Football</Text>
                </View>
                <View style={styles.sportChip}>
                  <Text style={styles.sportChipText}>Cricket</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Matches Played */}
        <View style={styles.section}>
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Matches Played</Text>
              <Text style={styles.sectionSubtleText}>Last 6 weeks</Text>
            </View>

            <View style={styles.statsImagePlaceholder}>
              <Text style={styles.placeholderText}>[Matches chart image]</Text>
            </View>
          </View>
        </View>

        {/* Skill Levels */}
        <View style={styles.section}>
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Skill Levels</Text>

            <View style={styles.statsImagePlaceholder}>
              <Text style={styles.placeholderText}>[Skill bars image]</Text>
            </View>
          </View>
        </View>

        {/* Badges & Achievements using ball/bat/trophy/target/crown/medal icons */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Badges &amp; Achievements</Text>
            <Text style={styles.sectionLink}>View All</Text>
          </View>

          <View style={styles.badgesGrid}>
            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="soccer"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>Hat-trick Hero</Text>
            </View>

            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="cricket"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>Century Maker</Text>
            </View>

            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="trophy"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>MVP</Text>
            </View>

            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="bullseye-arrow"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>50 Match Club</Text>
            </View>

            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="crown-outline"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>Team Captain</Text>
            </View>

            <View style={styles.badgeCard}>
              <View style={styles.badgeIconCircle}>
                <MaterialCommunityIcons
                  name="medal-outline"
                  size={22}
                  color="#333333"
                />
              </View>
              <Text style={styles.badgeLabel}>Tournament Winner</Text>
            </View>
          </View>
        </View>

        {/* Recent Activity with soccer / cricket / badminton icons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          <View style={styles.activityCard}>
            <View style={styles.activityLeftRow}>
              <View style={styles.activityIconCircle}>
                <MaterialCommunityIcons
                  name="soccer"
                  size={20}
                  color="#444444"
                />
              </View>
              <View>
                <Text style={styles.activityTitle}>Elite Football Arena</Text>
                <Text style={styles.activityMeta}>Nov 8, 2025</Text>
              </View>
            </View>
            <View style={styles.activityResultPillWon}>
              <Text style={styles.activityResultTextWon}>Won</Text>
            </View>
          </View>

          <View style={styles.activityCard}>
            <View style={styles.activityLeftRow}>
              <View style={styles.activityIconCircle}>
                <MaterialCommunityIcons
                  name="cricket"
                  size={20}
                  color="#444444"
                />
              </View>
              <View>
                <Text style={styles.activityTitle}>Champions Cricket</Text>
                <Text style={styles.activityMeta}>Nov 5, 2025</Text>
              </View>
            </View>
            <View style={styles.activityResultPillWon}>
              <Text style={styles.activityResultTextWon}>Won</Text>
            </View>
          </View>

          <View style={styles.activityCard}>
            <View style={styles.activityLeftRow}>
              <View style={styles.activityIconCircle}>
                <MaterialCommunityIcons
                  name="badminton"
                  size={20}
                  color="#444444"
                />
              </View>
              <View>
                <Text style={styles.activityTitle}>Ace Badminton</Text>
                <Text style={styles.activityMeta}>Nov 3, 2025</Text>
              </View>
            </View>
            <View style={styles.activityResultPillLost}>
              <Text style={styles.activityResultTextLost}>Lost</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 24 },

  headerTop: {
    backgroundColor: "#FF5757",
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#FFFFFF" },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileAvatar: { width: 56, height: 56, borderRadius: 28 },
  avatarCameraBadge: {
    position: "absolute",
    bottom: -4,
    left: 32,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  profileInfo: { flex: 1, marginLeft: 12 },
  profileName: { fontSize: 16, fontWeight: "700", color: "#FFFFFF" },
  profilePhone: { fontSize: 12, color: "#FFE5E5", marginTop: 2 },
  profileMeta: { fontSize: 12, color: "#FFE5E5", marginTop: 2 },
  profileRight: { alignItems: "flex-end" },

  proBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "rgba(237, 230, 13, 0.65)",
    marginBottom: 4,
  },
  proBadgeText: { fontSize: 12, fontWeight: "600", color: "#FFFFFF" },

  editProfileLink: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  editProfileText: { fontSize: 12, color: "#FFFFFF", marginLeft: 4 },

  smallStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  smallStatCard: {
    flex: 1,
    marginRight: 8,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    alignItems: "center",
  },
  smallStatIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFF5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  smallStatNumber: { fontSize: 16, fontWeight: "700", color: "#111111" },
  smallStatLabel: { fontSize: 12, color: "#777777", marginTop: 1 },

  section: { marginHorizontal: 16, marginTop: 16 },

  card: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },

  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 15, fontWeight: "600", color: "#111111" },
  sectionEditText: { fontSize: 12, color: "#FF5757", marginLeft: 4 },
  sectionSubtleText: { fontSize: 12, color: "#999999" },
  sectionLink: { fontSize: 12, color: "#FF5757" },

  editInlineButton: {
    flexDirection: "row",
    alignItems: "center",
  },

  aboutRow: { flexDirection: "row", marginBottom: 8 },

  verifiedChipPhone: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#E4F8EC",
    marginRight: 6,
  },
  verifiedTextPhone: { fontSize: 11, color: "#1E8747" },

  verifiedChipId: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#E5F0FF",
  },
  verifiedTextId: { fontSize: 11, color: "#1E5F87" },

  aboutText: {
    fontSize: 13,
    color: "#555555",
    lineHeight: 18,
    marginBottom: 8,
  },
  aboutMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  aboutMetaValue: {
    fontSize: 12,
    color: "#777777",
    marginLeft: 6,
  },

  sportChipRow: {
    flexDirection: "row",
    marginLeft: 6,
  },
  sportChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: "#FFE5E5",
    marginLeft: 4,
  },
  sportChipText: {
    fontSize: 11,
    color: "#FF5757",
  },

  statsImagePlaceholder: {
    height: 160,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: { fontSize: 12, color: "#AAAAAA" },

  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  badgeCard: {
    width: "30%",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  badgeIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  badgeLabel: { fontSize: 12, color: "#555555", textAlign: "center" },

  activityCard: {
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  activityLeftRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  activityIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFF5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  activityTitle: { fontSize: 13, fontWeight: "600", color: "#111111" },
  activityMeta: { fontSize: 11, color: "#777777", marginTop: 2 },

  activityResultPillWon: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#E5F8E8",
  },
  activityResultTextWon: {
    fontSize: 11,
    color: "#1E8747",
    fontWeight: "600",
  },
  activityResultPillLost: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#FFECEC",
  },
  activityResultTextLost: {
    fontSize: 11,
    color: "#FF5757",
    fontWeight: "600",
  },
});
