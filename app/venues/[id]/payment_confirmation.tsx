// app/venues/[id]/confirmation.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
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

const BookingConfirmationScreen: React.FC = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const bookingId = "BK25377100112";
  const venueName = "Elite Football Arena";
  const rating = 4.8;
  const area = "Miyapur";
  const distanceKm = 2.3;
  const dateLabel = "Fri, 7 Nov";
  const timeSlot = "07:00 AM";
  const totalPaid = 1466;

  const handleBackHome = () => {
    router.push("/tabs/home");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top success icon + text */}
        <View style={styles.topSection}>
          <View style={styles.successCircle}>
            <Feather name="check" size={24} color="#FFFFFF" />
          </View>
          <Text style={styles.successTitle}>Booking Confirmed! ✨</Text>
          <Text style={styles.successSubtitle}>
            Your slot has been successfully booked
          </Text>

          {/* Booking ID pill */}
          <View style={styles.bookingIdPill}>
            <Text style={styles.bookingIdLabel}>Booking ID</Text>
            <Text style={styles.bookingIdValue}>{bookingId}</Text>
            <Feather
              name="copy"
              size={14}
              color="#FF5757"
              style={{ marginLeft: 6 }}
            />
          </View>
        </View>

        {/* Main confirmation card */}
        <View style={styles.mainCard}>
          {/* Image with rating pill */}
          <View>
            <Image
              source={require("../../../assets/images/card-football.png")}
              style={styles.venueImage}
            />
            <View style={styles.imageRatingPill}>
              <Text style={styles.imageRatingStar}>★</Text>
              <Text style={styles.imageRatingText}>{rating.toFixed(1)}</Text>
            </View>
          </View>

          {/* Venue title row with translucent red over image */}
          <View style={styles.venueHeaderRow}>
            <View>
              <Text style={styles.venueName}>{venueName}</Text>
              <View style={styles.venueMetaRow}>
                <Feather name="map-pin" size={12} color="#FFFFFF" />
                <Text style={styles.venueMetaText}>
                  {area} · {distanceKm.toFixed(1)} km
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.directionsButton}>
              <Feather name="navigation-2" size={14} color="#FFFFFF" />
              <Text style={styles.directionsText}>Get Directions</Text>
            </TouchableOpacity>
          </View>

          {/* Date / time row */}
          <View style={styles.infoRowWrapper}>
            <View style={styles.infoCell}>
              <View style={styles.infoInlineRow}>
                <View style={styles.infoIconCircle}>
                  <Feather name="calendar" size={16} color="#FF5757" />
                </View>
                <View>
                  <Text style={styles.infoLabel}>Date</Text>
                  <Text style={styles.infoValue}>{dateLabel}</Text>
                </View>
              </View>
            </View>

            <View style={styles.infoCell}>
              <View style={styles.infoInlineRow}>
                <View style={styles.infoIconCircle}>
                  <Feather name="clock" size={16} color="#FF5757" />
                </View>
                <View>
                  <Text style={styles.infoLabel}>Time</Text>
                  <Text style={styles.infoValue}>{timeSlot}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Payment summary block inside card */}
          <View style={styles.paymentBlock}>
            <View style={styles.paymentBlockHeader}>
              <Text style={styles.paymentBlockLabel}>Payment Method</Text>
              <Text style={styles.paymentBlockMethod}>Wallet</Text>
            </View>
            <View style={styles.paymentBlockFooter}>
              <Text style={styles.paymentBlockTotalLabel}>Total Paid</Text>
              <Text style={styles.paymentBlockTotalValue}>₹{totalPaid}</Text>
            </View>
          </View>

          {/* Share / Receipt buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.shareButton}>
              <Feather name="share-2" size={16} color="#FFFFFF" />
              <Text style={styles.shareButtonText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.receiptButton}>
              <Feather name="download" size={16} color="#111111" />
              <Text style={styles.receiptButtonText}>Receipt</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* What’s Next? */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What&apos;s Next?</Text>

          <View style={styles.nextCard}>
            <View style={styles.nextIconCircle}>
              <Feather name="calendar" size={16} color="#FF5757" />
            </View>
            <View>
              <Text style={styles.nextTitle}>View My Bookings</Text>
              <Text style={styles.nextSubtitle}>
                Track all your reservations
              </Text>
            </View>
          </View>

          {/* Blue Invite Friends card */}
          <View style={[styles.nextCard, styles.nextCardBlue]}>
            <View style={styles.nextIconCircleBlue}>
              <Feather name="message-circle" size={16} color="#1B74E4" />
            </View>
            <View>
              <Text style={styles.nextTitleBlue}>Invite Friends</Text>
              <Text style={styles.nextSubtitleBlue}>
                Find players for your match
              </Text>
            </View>
          </View>

          <View style={[styles.nextCard, styles.rewardsCard]}>
            <View style={styles.rewardsIconCircle}>
              <MaterialCommunityIcons
                name="gift-outline"
                size={18}
                color="#FFB800"
              />
            </View>
            <View>
              <Text style={styles.nextTitle}>Earned Rewards!</Text>
              <Text style={styles.rewardsSubtitle}>+50 SportyFia Points</Text>
            </View>
            <MaterialCommunityIcons
              name="trophy-outline"
              size={18}
              color="#FFB800"
              style={{ marginLeft: "auto" }}
            />
          </View>
        </View>

        {/* Need help */}
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>Need Help?</Text>
          <Text style={styles.helpSubtitle}>
            Our support team is available 24/7 to assist you
          </Text>
          <Text style={styles.helpLink}>Contact Support</Text>
        </View>

        {/* Back to home button */}
        <TouchableOpacity style={styles.backHomeButton} onPress={handleBackHome}>
          <Text style={styles.backHomeText}>Back to home</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingConfirmationScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 24 },

  topSection: {
    alignItems: "center",
    marginTop: 24,
    marginBottom: 16,
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 4,
  },
  successSubtitle: {
    fontSize: 13,
    color: "#777777",
  },
  bookingIdPill: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F8F8F8",
  },
  bookingIdLabel: {
    fontSize: 11,
    color: "#777777",
    marginRight: 4,
  },
  bookingIdValue: {
    fontSize: 12,
    color: "#FF5757",
    fontWeight: "600",
  },

  mainCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    paddingBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    overflow: "hidden",
  },
  venueImage: {
    width: "100%",
    height: 170,
  },
  imageRatingPill: {
    position: "absolute",
    right: 16,
    top: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  imageRatingStar: { color: "#FFB800", marginRight: 4 },
  imageRatingText: { fontSize: 13, fontWeight: "600", color: "#111111" },

  venueHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 6,
    backgroundColor: "rgba(255, 87, 87, 0.85)",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -32, // overlap so text sits over image with space above
  },
  venueName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  venueMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  venueMetaText: {
    fontSize: 12,
    color: "#FFECEC",
    marginLeft: 4,
  },
  directionsButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 111, 111, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "center",
  },
  directionsText: {
    fontSize: 12,
    color: "#FFFFFF",
    marginLeft: 4,
  },

  infoRowWrapper: {
    flexDirection: "row",
    paddingHorizontal: 14,
    marginTop: 14,
  },
  infoCell: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "#F8F8F8",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  infoInlineRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#FFF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  infoLabel: { fontSize: 11, color: "#777777" },
  infoValue: { fontSize: 13, fontWeight: "600", color: "#111111" },

  paymentBlock: {
    marginTop: 10,
    marginHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "#FFEAEA",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  paymentBlockHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  paymentBlockLabel: { fontSize: 12, color: "#777777" },
  paymentBlockMethod: { fontSize: 13, fontWeight: "600", color: "#111111" },
  paymentBlockFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  paymentBlockTotalLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
  },
  paymentBlockTotalValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FF5757",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    paddingHorizontal: 14,
  },
  shareButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: "#FF5757",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  shareButtonText: {
    fontSize: 13,
    color: "#FFFFFF",
    marginLeft: 6,
    fontWeight: "600",
  },
  receiptButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  receiptButtonText: {
    fontSize: 13,
    color: "#111111",
    marginLeft: 6,
    fontWeight: "600",
  },

  section: {
    marginTop: 20,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111111",
    marginBottom: 8,
  },
  nextCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  nextIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  nextTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
  },
  nextSubtitle: {
    fontSize: 11,
    color: "#777777",
  },

  // Blue Invite Friends
  nextCardBlue: {
    backgroundColor: "#E9F3FF",
  },
  nextIconCircleBlue: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#D4E6FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  nextTitleBlue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#094074",
  },
  nextSubtitleBlue: {
    fontSize: 11,
    color: "#4A6FA5",
  },

  rewardsCard: {
    backgroundColor: "#FFF6E3",
  },
  rewardsIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFF0C2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  rewardsSubtitle: { fontSize: 11, color: "#C77A00" },

  helpCard: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: "#E5F8E8",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  helpTitle: { fontSize: 13, fontWeight: "600", color: "#111111" },
  helpSubtitle: { fontSize: 11, color: "#555555", marginTop: 2 },
  helpLink: {
    fontSize: 12,
    color: "#0077CC",
    marginTop: 6,
    textDecorationLine: "underline",
  },

  backHomeButton: {
    marginTop: 16,
    marginHorizontal: 32,
    borderRadius: 26,
    backgroundColor: "#FF5757",
    paddingVertical: 12,
    alignItems: "center",
  },
  backHomeText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
