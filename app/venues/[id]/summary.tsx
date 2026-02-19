// app/venues/[id]/summary.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type SportFilter = "Football" | "Cricket" | "Badminton";

type BookingSummaryParams = {
  id?: string;
  date?: string;
  timeSlot?: string;
  durationHours?: number;
  totalAmount?: number;
};

type VenueSummary = {
  id: string;
  name: string;
  sport: SportFilter;
  distanceKm: number;
  pricePerHour: number;
  rating: number;
  address: string;
};

const GST_RATE = 0.18;

const BookingSummaryScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams() as BookingSummaryParams;

  const id = params.id as string | undefined;
  const date = params.date as string | undefined;
  const timeSlot = params.timeSlot as string | undefined;
  const durationHours = params.durationHours as string | undefined;
  const totalAmount = params.totalAmount as string | undefined;

  const venue: VenueSummary = useMemo(
    () => ({
      id: id || "elite-football-arena",
      name: "Elite Football Arena",
      sport: "Football",
      distanceKm: 2.3,
      pricePerHour: 1200,
      rating: 4.8,
      address:
        "234, MG Road, Near Central Mall, Koramangala, Bangalore - 560034, Karnataka, India",
    }),
    [id]
  );

  const bookingDate = date || "Friday, 7th November 2025";
  const bookingSlot = timeSlot || "07:00 AM";
  const bookingDuration = Number(durationHours) || 1;

  const baseTotal =
    typeof totalAmount === "string"
      ? Number(totalAmount)
      : typeof totalAmount === "number"
      ? totalAmount
      : venue.pricePerHour * bookingDuration;

  const gstAmount = Math.round(baseTotal * GST_RATE);
  const grandTotal = baseTotal + gstAmount;

  const handleBack = () => router.back();

  const handleConfirmAndPay = () => {
    console.log("Confirm and pay", {
      venueId: venue.id,
      bookingDate,
      bookingSlot,
      bookingDuration,
      grandTotal,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Feather name="arrow-left" size={18} color="#111111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Summary</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Venue card */}
        <View style={styles.venueCard}>
          <Image
            source={require("../../../assets/images/card-football.png")}
            style={styles.venueImage}
          />
          <View style={styles.venueInfo}>
            <Text style={styles.venueName}>{venue.name}</Text>
            <View style={styles.venueMetaRow}>
              <Feather name="map-pin" size={12} color="#777777" />
              <Text style={styles.venueMeta}>
                Miyapur · {venue.distanceKm.toFixed(1)} km
              </Text>
            </View>
            <View style={styles.sportChip}>
              <Text style={styles.sportChipText}>{venue.sport}</Text>
            </View>
          </View>
          <View style={styles.venueRight}>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingStar}>★</Text>
              <Text style={styles.ratingValue}>{venue.rating.toFixed(1)}</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>₹{venue.pricePerHour}</Text>
              <Text style={styles.priceUnitInline}>/hour</Text>
            </View>
          </View>
        </View>

        {/* Booking details */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons
              name="clipboard-text-outline"
              size={18}
              color="#FF5757"
            />
            <Text style={styles.sectionTitle}>Booking Details</Text>
          </View>

          <View style={styles.detailsCard}>
            {/* Date */}
            <View style={styles.detailRow}>
              <View style={styles.detailIconCircle}>
                <Feather name="calendar" size={16} color="#FF5757" />
              </View>
              <View>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{bookingDate}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Time Slot */}
            <View style={styles.detailRow}>
              <View style={styles.detailIconCircle}>
                <Feather name="clock" size={16} color="#FF5757" />
              </View>
              <View>
                <Text style={styles.detailLabel}>Time Slot</Text>
                <Text style={styles.detailValue}>{bookingSlot}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Duration with hourglass icon */}
            <View style={styles.detailRow}>
              <View style={styles.detailIconCircle}>
                <MaterialCommunityIcons
                  name="timer-sand-empty"
                  size={18}
                  color="#FF5757"
                />
              </View>
              <View>
                <Text style={styles.detailLabel}>Duration</Text>
                <Text style={styles.detailValue}>
                  {bookingDuration} Hour{bookingDuration > 1 ? "s" : ""}
                </Text>
              </View>
            </View>
          </View>

          {/* Map / address card */}
          <View style={styles.mapCard}>
            <Image
              source={require("../../../assets/images/vector-sport-banner.png")}
              style={styles.mapImage}
            />
            <View style={styles.mapInfoRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.mapVenueName}>{venue.name}</Text>
                <Text style={styles.mapAddress}>{venue.address}</Text>
              </View>
              <Text style={styles.mapDistance}>
                {venue.distanceKm.toFixed(1)} km
              </Text>
            </View>
          </View>
        </View>

        {/* Payment summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons
              name="wallet-outline"
              size={18}
              color="#FF5757"
            />
            <Text style={styles.sectionTitle}>Payment Summary</Text>
          </View>

          <View style={styles.paymentCard}>
            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>Base Amount</Text>
              <Text style={styles.paymentValue}>₹{baseTotal}</Text>
            </View>

            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>
                GST ({GST_RATE * 100}%)
              </Text>
              <Text style={styles.paymentValue}>₹{gstAmount}</Text>
            </View>

            <View style={styles.paymentDivider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>₹{grandTotal}</Text>
            </View>
          </View>

          <View style={styles.savingBanner}>
            <MaterialCommunityIcons
              name="check-decagram"
              size={18}
              color="#1E8732"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.savingText}>
              You&apos;re saving ₹100 with SportyFia!
            </Text>
          </View>

          <TouchableOpacity
            style={styles.confirmMainButton}
            onPress={handleConfirmAndPay}
          >
            <Text style={styles.confirmMainText}>Confirm &amp; Pay</Text>
          </TouchableOpacity>
        </View>

        {/* Payment method */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons
              name="credit-card-outline"
              size={18}
              color="#FF5757"
            />
            <Text style={styles.sectionTitle}>Payment Method</Text>
          </View>

          <View style={styles.paymentMethodCard}>
            <View style={styles.paymentMethodRow}>
              <MaterialCommunityIcons
                name="wallet-outline"
                size={20}
                color="#FF5757"
                style={{ marginRight: 10 }}
              />
              <View>
                <Text style={styles.paymentMethodTitle}>SportyFia Wallet</Text>
                <Text style={styles.paymentMethodSubtitle}>
                  Balance: ₹2450
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.paymentMethodCard}>
            <View style={styles.paymentMethodRow}>
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={20}
                color="#FF5757"
                style={{ marginRight: 10 }}
              />
              <View>
                <Text style={styles.paymentMethodTitle}>Credit/Debit Card</Text>
                <Text style={styles.paymentMethodSubtitle}>
                  Visa, Mastercard, RuPay
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.termsRow}>
            <View style={styles.checkbox} />
            <Text style={styles.termsText}>
              By continuing, I accept the{" "}
              <Text style={styles.termsLink}>Terms &amp; Conditions</Text>
            </Text>
          </View>

          <View style={styles.secureRow}>
            <MaterialCommunityIcons
              name="shield-check-outline"
              size={18}
              color="#00A86B"
              style={{ marginRight: 8 }}
            />
            <View>
              <Text style={styles.secureTitle}>100% secure payment</Text>
              <Text style={styles.secureSubtitle}>
                Select a payment method and accept the Terms &amp; Conditions to
                continue.
              </Text>
            </View>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingSummaryScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 24 },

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
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#111111",
  },

  /* Venue card */
  venueCard: {
    marginHorizontal: 16,
    marginTop: 4,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    padding: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  venueImage: {
    width: 90,
    height: 70,
    borderRadius: 12,
    marginRight: 10,
  },
  venueInfo: { flex: 1, justifyContent: "space-between" },
  venueName: { fontSize: 14, fontWeight: "600", color: "#111111" },
  venueMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  venueMeta: { fontSize: 12, color: "#777777", marginLeft: 4 },
  sportChip: {
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "#F5F5F5",
  },
  sportChipText: { fontSize: 11, color: "#555555" },
  venueRight: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  ratingRow: { flexDirection: "row", alignItems: "center" },
  ratingStar: { color: "#FFB800", fontSize: 14, marginRight: 2 },
  ratingValue: { fontSize: 13, color: "#111111", fontWeight: "600" },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 8,
  },
  priceValue: { fontSize: 16, fontWeight: "700", color: "#FF5757" },
  priceUnitInline: { fontSize: 12, color: "#777777", marginLeft: 2 },

  /* Sections */
  section: { marginTop: 16, marginHorizontal: 16 },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111111",
    marginLeft: 6,
  },

  /* Booking details card */
  detailsCard: {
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
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  detailIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  detailLabel: { fontSize: 12, color: "#777777" },
  detailValue: { fontSize: 13, color: "#111111", marginTop: 2 },
  divider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 6,
  },

  /* Map card */
  mapCard: {
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    elevation: 1,
  },
  mapImage: { width: "100%", height: 140, resizeMode: "cover" },
  mapInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  mapVenueName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
    marginBottom: 2,
  },
  mapAddress: { fontSize: 12, color: "#777777", maxWidth: 260 },
  mapDistance: { fontSize: 12, color: "#777777" },

  /* Payment summary */
  paymentCard: {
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
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  paymentLabel: { fontSize: 13, color: "#777777" },
  paymentValue: { fontSize: 14, fontWeight: "600", color: "#111111" },
  paymentDivider: {
    height: 1,
    backgroundColor: "#F3D7D7",
    marginVertical: 6,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  totalLabel: { fontSize: 14, fontWeight: "600", color: "#111111" },
  totalValue: { fontSize: 16, fontWeight: "700", color: "#FF5757" },

  savingBanner: {
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: "#E5F8E8",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  savingText: { fontSize: 13, color: "#1E8732" },

  confirmMainButton: {
    marginTop: 12,
    borderRadius: 24,
    backgroundColor: "#FF5757",
    paddingVertical: 12,
    alignItems: "center",
  },
  confirmMainText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  /* Payment method */
  paymentMethodCard: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  paymentMethodRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  paymentMethodTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
  },
  paymentMethodSubtitle: { fontSize: 12, color: "#777777" },

  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D0D0D0",
    marginRight: 8,
  },
  termsText: { fontSize: 12, color: "#777777", flex: 1 },
  termsLink: { color: "#FF5757" },

  secureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 12,
  },
  secureTitle: { fontSize: 13, fontWeight: "600", color: "#111111" },
  secureSubtitle: {
    fontSize: 11,
    color: "#999999",
    marginTop: 2,
    maxWidth: 260,
  },
});
