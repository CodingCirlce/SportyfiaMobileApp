// app/tabs/mysports.tsx
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type SportFilter = "Football" | "Cricket" | "Badminton" | "Other";

const renderSportIcon = (sport: SportFilter) => {
  if (sport === "Football") return <Text style={styles.sportEmoji}>⚽</Text>;
  if (sport === "Cricket") return <Text style={styles.sportEmoji}>🏏</Text>;
  if (sport === "Badminton") return <Text style={styles.sportEmoji}>🏸</Text>;
  return <Text style={styles.sportEmoji}>🎯</Text>;
};

const MySportsScreen: React.FC = () => {
  const router = useRouter();

  const [bookingFilter, setBookingFilter] = useState<
    "upcoming" | "completed" | "cancelled"
  >("upcoming");

  const handleHostMatch = () => {
    console.log("Host Match tapped");
  };

  const handleJoinMatch = () => {
    console.log("Join Match tapped");
  };

  const handleCardPress = () => {
    // change "/host-game" to your actual details route path
    router.push("/tabs/host-game");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top hero image only */}
        <View style={styles.heroImageCard}>
          <Image
            source={require("../../assets/images/My_Sports Playing Football.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        {/* Host / Join quick actions */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={[styles.quickActionCard, styles.hostCard]}
            onPress={handleHostMatch}
            activeOpacity={0.9}
          >
            <Image style={styles.quickActionImage} resizeMode="cover" />
            <View style={styles.quickActionOverlay} />
            <View style={styles.quickActionTextBlock}>
              <Text style={styles.quickActionTitle}>Host Match</Text>
              <Text style={styles.quickActionSubtitle}>Create games</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickActionCard, styles.joinCard]}
            onPress={handleJoinMatch}
            activeOpacity={0.9}
          >
            <Image style={styles.quickActionImage} resizeMode="cover" />
            <View style={styles.quickActionOverlay} />
            <View style={styles.quickActionTextBlock}>
              <Text style={styles.quickActionTitle}>Join Match</Text>
              <Text style={styles.quickActionSubtitle}>Find games</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Hosted Matches */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Hosted Matches</Text>
            <Text style={styles.sectionMeta}>2 Active</Text>
          </View>

          {/* Football hosted card */}
          <TouchableOpacity
            style={styles.matchCard}
            activeOpacity={0.9}
            onPress={handleCardPress}
          >
            <View style={styles.matchHeaderRow}>
              <View style={styles.matchSportRow}>
                <View style={styles.sportIconCircle}>
                  {renderSportIcon("Football")}
                </View>
                <View>
                  <Text style={styles.matchSportName}>Football</Text>
                  <Text style={styles.matchTagline}>Regular</Text>
                </View>
              </View>
              <View style={styles.statusPillActive}>
                <Text style={styles.statusPillText}>Active</Text>
              </View>
            </View>

            {/* Row 1: Location / Date */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Koramangala</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Dec 20, 2024</Text>
                </View>
              </View>
            </View>

            {/* Row 2: Time / Level */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>6:00 PM - 8:00 PM</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="activity" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Intermediate</Text>
                </View>
              </View>
            </View>

            <View style={styles.playersRow}>
              <Text style={styles.playersLabel}>Players Joined</Text>
              <Text style={styles.playersCount}>7/10</Text>
            </View>

            <View style={styles.progressBarTrack}>
              <View style={[styles.progressBarFill, { width: "70%" }]} />
            </View>
          </TouchableOpacity>

          {/* Cricket hosted card */}
          <TouchableOpacity
            style={styles.matchCard}
            activeOpacity={0.9}
            onPress={handleCardPress}
          >
            <View style={styles.matchHeaderRow}>
              <View style={styles.matchSportRow}>
                <View style={styles.sportIconCircle}>
                  {renderSportIcon("Cricket")}
                </View>
                <View>
                  <Text style={styles.matchSportName}>Cricket</Text>
                  <Text style={styles.matchTagline}>Coaching</Text>
                </View>
              </View>
              <View style={styles.statusPillOngoing}>
                <Text style={styles.statusPillText}>Ongoing</Text>
              </View>
            </View>

            {/* Row 1: Location / Date */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Indiranagar</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Dec 22, 2024</Text>
                </View>
              </View>
            </View>

            {/* Row 2: Time / Level */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>6:00 PM - 8:00 PM</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="activity" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Intermediate</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Joined Matches */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Joined Matches</Text>
            <Text style={styles.sectionMeta}>2 Total</Text>
          </View>

          {/* Badminton joined */}
          <TouchableOpacity
            style={styles.matchCard}
            activeOpacity={0.9}
            onPress={handleCardPress}
          >
            <View style={styles.matchHeaderRow}>
              <View style={styles.matchSportRow}>
                <View style={styles.sportIconCircle}>
                  {renderSportIcon("Badminton")}
                </View>
                <View>
                  <Text style={styles.matchSportName}>Badminton</Text>
                  <Text style={styles.matchTagline}>Host: Rahul Sharma</Text>
                </View>
              </View>
              <View style={styles.statusPillUpcoming}>
                <Text style={styles.statusPillText}>Upcoming</Text>
              </View>
            </View>

            {/* Row 1: Location / Date */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Ace Badminton Center</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Dec 19, 2024</Text>
                </View>
              </View>
            </View>

            {/* Row 2: Time */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>7:00 PM - 9:00 PM</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem} />
            </View>

            <View style={[styles.feePill, { backgroundColor: "#FFF3E4" }]}>
              <Text style={[styles.feePillText, { color: "#FF8A34" }]}>
                Paid Entry
              </Text>
              <Text style={[styles.feePillAmount, { color: "#FF8A34" }]}>
                ₹600
              </Text>
            </View>
          </TouchableOpacity>

          {/* Basketball joined */}
          <TouchableOpacity
            style={styles.matchCard}
            activeOpacity={0.9}
            onPress={handleCardPress}
          >
            <View style={styles.matchHeaderRow}>
              <View style={styles.matchSportRow}>
                <View style={styles.sportIconCircle}>
                  {renderSportIcon("Other")}
                </View>
                <View>
                  <Text style={styles.matchSportName}>Basketball</Text>
                  <Text style={styles.matchTagline}>Host: Priya Kumar</Text>
                </View>
              </View>
              <View style={styles.statusPillCompleted}>
                <Text style={styles.statusPillText}>Completed</Text>
              </View>
            </View>

            {/* Row 1: Location / Date */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Courtside Arena</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>Dec 15, 2024</Text>
                </View>
              </View>
            </View>

            {/* Row 2: Time */}
            <View style={styles.metaTwoColRow}>
              <View style={styles.metaTwoColItem}>
                <View style={styles.matchMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.matchMetaText}>5:00 PM - 7:00 PM</Text>
                </View>
              </View>
              <View style={styles.metaTwoColItem} />
            </View>

            <View style={[styles.feePill, { backgroundColor: "#E5F8E8" }]}>
              <Text style={[styles.feePillText, { color: "#1E8747" }]}>
                Free Entry
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Bookings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bookings</Text>

          {/* Filter tabs */}
          <View style={styles.bookingsTabsRow}>
            <TouchableOpacity
              style={[
                styles.bookingsTab,
                bookingFilter === "upcoming" && styles.bookingsTabActive,
              ]}
              onPress={() => setBookingFilter("upcoming")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.bookingsTabText,
                  bookingFilter === "upcoming" &&
                    styles.bookingsTabTextActive,
                ]}
              >
                Upcoming
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.bookingsTab,
                bookingFilter === "completed" && styles.bookingsTabActive,
              ]}
              onPress={() => setBookingFilter("completed")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.bookingsTabText,
                  bookingFilter === "completed" &&
                    styles.bookingsTabTextActive,
                ]}
              >
                Completed
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.bookingsTab,
                bookingFilter === "cancelled" && styles.bookingsTabActive,
              ]}
              onPress={() => setBookingFilter("cancelled")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.bookingsTabText,
                  bookingFilter === "cancelled" &&
                    styles.bookingsTabTextActive,
                ]}
              >
                Cancelled
              </Text>
            </TouchableOpacity>
          </View>

          {/* Upcoming booking card */}
          {bookingFilter === "upcoming" && (
            <TouchableOpacity
              style={styles.bookingCard}
              activeOpacity={0.9}
              onPress={handleCardPress}
            >
              <Image
                source={require("../../assets/images/card-cricket.png")}
                style={styles.bookingImage}
                resizeMode="cover"
              />

              <View style={styles.bookingBadgeRow}>
                <View style={styles.bookingTagLeft}>
                  <Text style={styles.bookingTagLeftText}>Cricket</Text>
                </View>
                <View style={styles.bookingTagRight}>
                  <Text style={styles.bookingTagRightText}>Confirmed</Text>
                </View>
              </View>

              <View style={styles.bookingInfo}>
                <View style={styles.bookingTitleRow}>
                  <Text style={styles.bookingTitle}>
                    Champions Cricket Ground
                  </Text>
                  <View style={styles.bookingRatingRow}>
                    <Feather name="star" size={12} color="#FFB800" />
                    <Text style={styles.bookingRatingText}>4.2</Text>
                  </View>
                </View>

                <View style={styles.bookingMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>1.2 km · Miyapur</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>Nov 1, 2025</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>
                    06:00 PM - 07:00 PM
                  </Text>
                </View>

                <View style={styles.bookingFooterRow}>
                  <Text style={styles.bookingTotalLabel}>Total ₹600</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}

          {/* Completed booking card */}
          {bookingFilter === "completed" && (
            <TouchableOpacity
              style={styles.bookingCard}
              activeOpacity={0.9}
              onPress={handleCardPress}
            >
              <Image
                source={require("../../assets/images/card-football.png")}
                style={styles.bookingImage}
                resizeMode="cover"
              />

              <View style={styles.bookingBadgeRow}>
                <View style={styles.bookingTagLeft}>
                  <Text style={styles.bookingTagLeftText}>Football</Text>
                </View>
                <View style={styles.bookingTagRightGrey}>
                  <Text style={styles.bookingTagRightGreyText}>Completed</Text>
                </View>
              </View>

              <View style={styles.bookingInfo}>
                <View style={styles.bookingTitleRow}>
                  <Text style={styles.bookingTitle}>Elite Football Arena</Text>
                  <View style={styles.bookingRatingRow}>
                    <Feather name="star" size={12} color="#FFB800" />
                    <Text style={styles.bookingRatingText}>4.8</Text>
                  </View>
                </View>

                <View style={styles.bookingMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>0.7 km · Miyapur</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>Nov 3, 2025</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>
                    04:00 PM - 05:00 PM
                  </Text>
                </View>

                <View style={styles.bookingFooterRow}>
                  <Text style={styles.bookingTotalLabel}>Total ₹600</Text>
                  <TouchableOpacity
                    style={styles.bookingActionButton}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.bookingActionButtonText}>Invoice</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          )}

          {/* Cancelled booking card */}
          {bookingFilter === "cancelled" && (
            <TouchableOpacity
              style={styles.bookingCard}
              activeOpacity={0.9}
              onPress={handleCardPress}
            >
              <Image
                source={require("../../assets/images/card-cricket.png")}
                style={styles.bookingImage}
                resizeMode="cover"
              />

              <View style={styles.bookingBadgeRow}>
                <View style={styles.bookingTagLeft}>
                  <Text style={styles.bookingTagLeftText}>Cricket</Text>
                </View>
                <View style={styles.bookingTagCancelled}>
                  <Text style={styles.bookingTagCancelledText}>Cancelled</Text>
                </View>
              </View>

              <View style={styles.bookingInfo}>
                <View style={styles.bookingTitleRow}>
                  <Text style={styles.bookingTitle}>
                    Champions Cricket Ground
                  </Text>
                  <View style={styles.bookingRatingRow}>
                    <Feather name="star" size={12} color="#FFB800" />
                    <Text style={styles.bookingRatingText}>4.2</Text>
                  </View>
                </View>

                <View style={styles.bookingMetaRow}>
                  <Feather name="map-pin" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>1.2 km · Miyapur</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="calendar" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>Nov 1, 2025</Text>
                </View>
                <View style={styles.bookingMetaRow}>
                  <Feather name="clock" size={12} color="#777777" />
                  <Text style={styles.bookingMetaText}>
                    06:00 PM - 07:00 PM
                  </Text>
                </View>

                <View style={styles.bookingFooterRow}>
                  <Text style={styles.bookingTotalLabel}>Total ₹600</Text>
                  <TouchableOpacity
                    style={styles.bookingActionButton}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.bookingActionButtonText}>
                      Book Again
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MySportsScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 24 },

  heroImageCard: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 20,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: 220,
  },

  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginTop: 14,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 18,
    overflow: "hidden",
    height: 120,
    marginRight: 8,
    backgroundColor: "#00000010",
  },
  hostCard: {},
  joinCard: { marginRight: 0, marginLeft: 8 },
  quickActionImage: { width: "100%", height: "100%" },
  quickActionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  quickActionTextBlock: {
    position: "absolute",
    left: 12,
    bottom: 12,
  },
  quickActionTitle: { fontSize: 14, fontWeight: "700", color: "#FFFFFF" },
  quickActionSubtitle: { fontSize: 11, color: "#FFFFFF" },

  section: { marginHorizontal: 16, marginTop: 18 },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 15, fontWeight: "600", color: "#111111" },
  sectionMeta: { fontSize: 12, color: "#FF5757" },

  matchCard: {
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  matchHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  matchSportRow: { flexDirection: "row", alignItems: "center" },
  sportIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FFF5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  sportEmoji: {
    fontSize: 18,
  },
  matchSportName: { fontSize: 14, fontWeight: "600", color: "#111111" },
  matchTagline: { fontSize: 11, color: "#777777", marginTop: 2 },

  statusPillActive: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#1E8747",
  },
  statusPillOngoing: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#2B7BFF",
  },
  statusPillUpcoming: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#FFB800",
  },
  statusPillCompleted: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#E0E0E0",
  },
  statusPillText: { fontSize: 11, color: "#FFFFFF", fontWeight: "600" },

  matchMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  matchMetaText: {
    fontSize: 11,
    color: "#777777",
    marginLeft: 6,
  },

  metaTwoColRow: {
    flexDirection: "row",
    marginTop: 4,
  },
  metaTwoColItem: {
    flex: 1,
  },

  playersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  playersLabel: { fontSize: 11, color: "#777777" },
  playersCount: { fontSize: 12, fontWeight: "600", color: "#111111" },
  progressBarTrack: {
    marginTop: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#F0F0F0",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#FF5757",
  },

  feePill: {
    marginTop: 10,
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  feePillText: { fontSize: 11, fontWeight: "500" },
  feePillAmount: { fontSize: 12, fontWeight: "600" },

  bookingsTabsRow: {
    flexDirection: "row",
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 2,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  bookingsTab: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 18,
    alignItems: "center",
  },
  bookingsTabActive: {
    backgroundColor: "#FF5757",
  },
  bookingsTabText: { fontSize: 11, color: "#777777" },
  bookingsTabTextActive: { color: "#FFFFFF", fontWeight: "600" },

  bookingCard: {
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    marginTop: 8,
    overflow: "hidden",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  bookingImage: { width: "100%", height: 150 },
  bookingBadgeRow: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bookingTagLeft: {
    borderRadius: 14,
    backgroundColor: "#FF5757",
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bookingTagLeftText: { fontSize: 11, color: "#FFFFFF" },
  bookingTagRight: {
    borderRadius: 14,
    backgroundColor: "#1E8747",
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bookingTagRightText: { fontSize: 11, color: "#FFFFFF" },

  bookingTagRightGrey: {
    borderRadius: 14,
    backgroundColor: "#E0E0E0",
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bookingTagRightGreyText: { fontSize: 11, color: "#555555" },

  bookingTagCancelled: {
    borderRadius: 14,
    backgroundColor: "#FFE5E5",
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bookingTagCancelledText: { fontSize: 11, color: "#FF5757" },

  bookingInfo: { paddingHorizontal: 14, paddingVertical: 10 },
  bookingTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bookingTitle: { fontSize: 14, fontWeight: "600", color: "#111111" },
  bookingRatingRow: { flexDirection: "row", alignItems: "center" },
  bookingRatingText: {
    fontSize: 11,
    color: "#777777",
    marginLeft: 4,
  },

  bookingMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  bookingMetaText: {
    fontSize: 11,
    color: "#777777",
    marginLeft: 6,
  },
  bookingFooterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  bookingTotalLabel: { fontSize: 12, color: "#777777" },

  bookingActionButton: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: "#FF5757",
    marginLeft: 8,
  },
  bookingActionButtonText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
