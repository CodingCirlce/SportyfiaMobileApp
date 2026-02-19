import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Params = {
  sport?: string;
  location?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  accessType?: string;
  skillLevel?: string;
  activityType?: string;
  paymentType?: string;
  playersCount?: string;
};

const GameDetailsScreen: React.FC = () => {
  const router = useRouter();
  const raw = useLocalSearchParams<Params>();

  const sport = raw.sport || "Football";
  const location = raw.location || "Miyapur, Hyderabad";
  const date = raw.date || "Today (15 Nov 2025)";
  const timeRange =
    raw.startTime && raw.endTime
      ? `${raw.startTime} - ${raw.endTime}`
      : "10:30 AM - 12:30 PM";
  const skill = raw.skillLevel || "Intermediate";
  const access = raw.accessType === "private" ? "Private" : "Public";
  const activity = raw.activityType || "Regular";
  const payment =
    raw.paymentType === "pay" ? "₹200 per person" : "Free to join";
  const players = Number(raw.playersCount || "10");
  const filled = 3; // dummy

  const handleBack = () => router.back();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Feather name="arrow-left" size={20} color="#111111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Game Details</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <Feather name="share-2" size={18} color="#111111" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTopRow}>
            <View style={styles.sportIconCircle}>
              <Text style={styles.sportIconText}>⚽</Text>
            </View>
            <View style={styles.summaryTextBlock}>
              <Text style={styles.summarySport}>{sport}</Text>
              <Text style={styles.summaryActivity}>{activity}</Text>
            </View>
            <View style={styles.accessPill}>
              <Text style={styles.accessText}>{access}</Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <Feather name="map-pin" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>{location}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Feather name="calendar" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>{date}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Feather name="clock" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>{timeRange}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Feather name="zap" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>{skill}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Feather name="users" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>
              {filled}/{players} Players
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Feather name="dollar-sign" size={14} color="#FFE5E5" />
            <Text style={styles.summaryRowText}>{payment}</Text>
          </View>

          <View style={styles.slotsBarRow}>
            <Text style={styles.slotsLabel}>
              Slots filled {filled}/{players}
            </Text>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${(filled / players) * 100}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Share link */}
        <View style={styles.shareCard}>
          <View>
            <Text style={styles.shareTitle}>Share game link</Text>
            <Text style={styles.shareSubtitle}>Invite players to join</Text>
          </View>
          <TouchableOpacity style={styles.copyButton}>
            <Text style={styles.copyText}>Copy</Text>
          </TouchableOpacity>
        </View>

        {/* Players joined dummy */}
        <Text style={styles.sectionTitle}>Players Joined</Text>
        <Text style={styles.sectionSubtitle}>2 Confirmed · 1 Pending</Text>

        <View style={styles.playerCard}>
          <View style={styles.playerLeft}>
            <View style={styles.avatarCircle} />
            <View style={styles.playerInfo}>
              <Text style={styles.playerName}>Rahul Sharma</Text>
              <Text style={styles.playerMeta}>Intermediate · Confirmed</Text>
            </View>
          </View>
          <Feather name="eye" size={16} color="#777777" />
        </View>

        <View style={styles.playerCard}>
          <View style={styles.playerLeft}>
            <View style={styles.avatarCircle} />
            <View style={styles.playerInfo}>
              <Text style={styles.playerName}>Priya Patel</Text>
              <Text style={styles.playerMeta}>Pro · Pending</Text>
            </View>
          </View>
          <Feather name="eye" size={16} color="#777777" />
        </View>

        {/* Slots remaining */}
        <View style={styles.slotsRemainingCard}>
          <Text style={styles.slotsRemainingText}>
            {players - filled} slots remaining
          </Text>
          <Text style={styles.slotsRemainingSub}>
            Share the game link to fill the spots
          </Text>
        </View>

        {/* Host controls */}
        <Text style={styles.sectionTitle}>Host Controls</Text>

        <View style={styles.hostControlsRow}>
          <View style={styles.hostControlCard}>
            <Feather name="zap" size={20} color="#FF5757" />
            <Text style={styles.hostControlTitle}>Quick Actions</Text>
            <Text style={styles.hostControlSub}>Accept all pending</Text>
          </View>
          <View style={styles.hostControlCard}>
            <Feather name="share-2" size={20} color="#FF5757" />
            <Text style={styles.hostControlTitle}>Share</Text>
            <Text style={styles.hostControlSub}>Invite via WhatsApp</Text>
          </View>
        </View>

        <View style={styles.gameLiveBanner}>
          <Feather name="check-circle" size={18} color="#20A953" />
          <View style={{ marginLeft: 8 }}>
            <Text style={styles.gameLiveTitle}>Game is Live!</Text>
            <Text style={styles.gameLiveText}>
              Your game is now visible to all players. You&apos;ll be notified
              when someone requests to join.
            </Text>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameDetailsScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingHorizontal: 16, paddingBottom: 24 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: "space-between",
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#111111" },
  summaryCard: {
    marginTop: 8,
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#FF5757",
  },
  summaryTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  sportIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFE9EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  sportIconText: { fontSize: 20 },
  summaryTextBlock: { flex: 1 },
  summarySport: { fontSize: 15, fontWeight: "700", color: "#FFFFFF" },
  summaryActivity: { fontSize: 12, color: "#FFE5E5" },
  accessPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: "#FF8080",
  },
  accessText: { fontSize: 11, color: "#FFFFFF" },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  summaryRowText: {
    fontSize: 12,
    color: "#FFE5E5",
    marginLeft: 6,
  },
  slotsBarRow: { marginTop: 10 },
  slotsLabel: { fontSize: 11, color: "#FFE5E5", marginBottom: 4 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FF8A8A",
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
  },
  shareCard: {
    marginTop: 16,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  shareTitle: { fontSize: 13, fontWeight: "600", color: "#111111" },
  shareSubtitle: { fontSize: 11, color: "#777777", marginTop: 2 },
  copyButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#FF5757",
  },
  copyText: { fontSize: 12, color: "#FFFFFF", fontWeight: "600" },
  sectionTitle: {
    marginTop: 18,
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
  },
  sectionSubtitle: { fontSize: 11, color: "#777777", marginTop: 4 },
  playerCard: {
    marginTop: 10,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  playerLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E0E0E0",
    marginRight: 10,
  },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 13, fontWeight: "600", color: "#111111" },
  playerMeta: { fontSize: 11, color: "#777777", marginTop: 2 },
  slotsRemainingCard: {
    marginTop: 14,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: "center",
    elevation: 1,
  },
  slotsRemainingText: { fontSize: 13, color: "#111111", fontWeight: "600" },
  slotsRemainingSub: { fontSize: 11, color: "#777777", marginTop: 2 },
  hostControlsRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  hostControlCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginRight: 10,
    elevation: 1,
  },
  hostControlTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
    marginTop: 6,
  },
  hostControlSub: { fontSize: 11, color: "#777777", marginTop: 2 },
  gameLiveBanner: {
    marginTop: 14,
    borderRadius: 18,
    backgroundColor: "#E7F7EC",
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  gameLiveTitle: { fontSize: 13, fontWeight: "600", color: "#1E8732" },
  gameLiveText: { fontSize: 11, color: "#1E8732", marginTop: 2 },
});
