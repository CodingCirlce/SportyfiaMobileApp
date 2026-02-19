// app/venues/[id].tsx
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

type AmenityKey = "wifi" | "parking" | "cafeteria" | "coolers";

type VenueDetails = {
  id: string;
  name: string;
  sport: "Football" | "Cricket" | "Badminton";
  area: string;
  city: string;
  distanceKm: number;
  pricePerHour: number;
  rating: number;
  phone: string;
  weekdayHours: string;
  weekendHours: string;
  amenities: AmenityKey[];
  about: string;
  rules: string[];
  mainImage: any;
  mapImage: any;
  address: string;
};

// TODO: replace with backend data later
const VENUE_DETAILS: VenueDetails[] = [
  {
    id: "elite-football-arena",
    name: "Elite Football Arena",
    sport: "Football",
    area: "Miyapur",
    city: "Hyderabad",
    distanceKm: 2.3,
    pricePerHour: 800,
    rating: 4.8,
    phone: "+91 7075997555",
    weekdayHours: "Weekdays 9 AM – 11 PM",
    weekendHours: "Weekend’s 7AM – 12PM",
    amenities: ["wifi", "parking", "cafeteria", "coolers"],
    about:
      "Elite Football Arena is a premium sports facility offering world-class infrastructure and amenities. With state-of-the-art equipment and well-maintained grounds, it provides the perfect environment for players of all skill levels.",
    rules: [
      "Please arrive 10 minutes before your booking time. Late arrivals may result in reduced playing time.",
      "Proper sports attire and non-marking shoes are mandatory for all players.",
      "Smoking, alcohol, and outside food are strictly prohibited.",
      "Cancellations must be made at least 4 hours prior to booking time for a full refund.",
    ],
    mainImage: require("../../../assets/images/card-football.png"),
    mapImage: require("../../../assets/images/card-football.png"),
    address:
      "234, MG Road, Near Central Mall, Koramangala, Bangalore - 560034, Karnataka, India",
  },
];

const amenityLabel: Record<AmenityKey, string> = {
  wifi: "Free WiFi",
  parking: "Parking",
  cafeteria: "Cafeteria",
  coolers: "Cooler’s",
};

const VenueDetailsScreen: React.FC = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const venue = useMemo(
    () => VENUE_DETAILS.find((v) => v.id === id) ?? VENUE_DETAILS[0],
    [id]
  );

  const handleBookNow = () => {
    router.push(`/venues/${venue.id}/select-slot`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top image + actions */}
        <View style={styles.heroWrapper}>
          <Image source={venue.mainImage} style={styles.heroImage} />

          <View style={styles.heroTopRow}>
            <TouchableOpacity
              style={styles.roundIconButton}
              onPress={handleBack}
            >
              <Feather name="arrow-left" size={18} color="#111111" />
            </TouchableOpacity>

            <View style={styles.heroActionsRight}>
              <TouchableOpacity style={styles.roundIconButton}>
                <Feather name="share-2" size={18} color="#111111" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.roundIconButton}>
                <Feather name="heart" size={18} color="#FF5757" />
              </TouchableOpacity>
            </View>
          </View>

          {/* small dots under image */}
          <View style={styles.heroDotsRow}>
            <View style={[styles.heroDot, styles.heroDotActive]} />
            <View style={styles.heroDot} />
            <View style={styles.heroDot} />
            <View style={styles.heroDot} />
          </View>

          {/* Rating pill */}
          <View style={styles.ratingPill}>
            <Text style={styles.ratingStar}>★</Text>
            <Text style={styles.ratingText}>{venue.rating.toFixed(1)}</Text>
          </View>
        </View>

        {/* Main card section */}
        <View style={styles.mainCard}>
          {/* Title + price */}
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.venueName}>{venue.name}</Text>
              {/* single location row with icon */}
              <View style={styles.locationRow}>
                <Feather name="map-pin" size={12} color="#777777" />
                <Text style={styles.venueLocation}>
                  {venue.area} · {venue.distanceKm.toFixed(1)} km
                </Text>
              </View>
            </View>

            <View style={styles.priceColumn}>
              <Text style={styles.priceValue}>₹{venue.pricePerHour}</Text>
              <Text style={styles.priceUnit}>Per hour</Text>
            </View>
          </View>

          {/* Phone + timings + Book Now in column layout */}
          <View style={styles.infoAndBookRow}>
            <View style={styles.infoColumn}>
              <View style={styles.infoRow}>
                <Feather name="phone-call" size={14} color="#000000ff" />
                <Text style={styles.infoText}>{venue.phone}</Text>
              </View>

              <View style={styles.infoRow}>
                <Feather name="clock" size={14} color="#000000ff" />
                <Text style={styles.infoText}>{venue.weekdayHours}</Text>
              </View>

              <View style={styles.infoRow}>
                <Feather name="clock" size={14} color="#000000ff" />
                <Text style={styles.infoText}>{venue.weekendHours}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.bookNowButton}
              onPress={handleBookNow}
            >
              <Text style={styles.bookNowText}>Book Now</Text>
            </TouchableOpacity>
          </View>

          {/* Amenities */}
          <View style={styles.amenitiesRow}>
            {venue.amenities.map((key) => (
              <View key={key} style={styles.amenityBox}>
                {key === "wifi" && (
                  <Feather name="wifi" size={18} color="#FF5757" />
                )}
                {key === "parking" && (
                  <MaterialCommunityIcons
                    name="car-outline"
                    size={20}
                    color="#FF5757"
                  />
                )}
                {key === "cafeteria" && (
                  <Feather name="coffee" size={18} color="#FF5757" />
                )}
                {key === "coolers" && (
                  <MaterialCommunityIcons
                    name="air-conditioner"
                    size={20}
                    color="#FF5757"
                  />
                )}
                <Text style={styles.amenityText}>{amenityLabel[key]}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* About Venue */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Feather name="info" size={16} color="#FF5757" />
            <Text style={styles.sectionTitle}>About Venue</Text>
          </View>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionBodyText}>{venue.about}</Text>
          </View>
        </View>

        {/* Map section */}
        <View style={styles.section}>
          <Image source={venue.mapImage} style={styles.mapImage} />
          <View style={styles.mapInfoRow}>
            <View>
              <Text style={styles.mapVenueName}>{venue.name}</Text>
              <Text style={styles.mapAddress}>{venue.address}</Text>
            </View>
            <Text style={styles.mapDistance}>
              {venue.distanceKm.toFixed(1)} km
            </Text>
          </View>
        </View>

        {/* Venue Rules */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Feather name="alert-circle" size={16} color="#FF5757" />
            <Text style={styles.sectionTitle}>Venue Rules</Text>
          </View>
          <View style={styles.sectionCard}>
            {venue.rules.map((rule, index) => (
              <View key={index} style={styles.ruleRow}>
                <View style={styles.ruleDot} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Feather name="message-circle" size={16} color="#FF5757" />
            <Text style={styles.sectionTitle}>Reviews</Text>
          </View>

          <View style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <Text style={styles.reviewName}>Rahul Kumar</Text>
              <View style={styles.reviewRatingRow}>
                <Text style={styles.reviewStar}>★</Text>
                <Text style={styles.reviewRatingText}>5.0</Text>
              </View>
            </View>
            <Text style={styles.reviewMeta}>2 days ago</Text>
            <Text style={styles.reviewBody}>
              Excellent facility! Well maintained and great staff.
            </Text>
          </View>

          <View style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <Text style={styles.reviewName}>Priya Sharma</Text>
              <View style={styles.reviewRatingRow}>
                <Text style={styles.reviewStar}>★</Text>
                <Text style={styles.reviewRatingText}>4.5</Text>
              </View>
            </View>
            <Text style={styles.reviewMeta}>1 week ago</Text>
            <Text style={styles.reviewBody}>
              Good venue, but parking can be tight during peak hours.
            </Text>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default VenueDetailsScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 16 },

  heroWrapper: { position: "relative" },
  heroImage: { width: "100%", height: 220 },
  heroTopRow: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  roundIconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  heroActionsRight: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 8,
  },
  heroDotsRow: {
    position: "absolute",
    bottom: 10,
    alignSelf: "center",
    flexDirection: "row",
  },
  heroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E0E0E0",
    marginHorizontal: 3,
  },
  heroDotActive: { backgroundColor: "#FF5757" },
  ratingPill: {
    position: "absolute",
    right: 16,
    bottom: -14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    elevation: 2,
  },
  ratingStar: { color: "#FFB800", marginRight: 4 },
  ratingText: { fontSize: 13, fontWeight: "600", color: "#111111" },

  mainCard: {
    marginTop: 24,
    marginHorizontal: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  venueName: { fontSize: 18, fontWeight: "700", color: "#111111" },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  venueLocation: { fontSize: 13, color: "#777777", marginLeft: 4 },
  priceColumn: { alignItems: "flex-end" },
  priceValue: { fontSize: 18, fontWeight: "700", color: "#FF5757" },
  priceUnit: { fontSize: 12, color: "#777777" },

  infoAndBookRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    alignItems: "flex-start",
  },
  infoColumn: { flex: 1, paddingRight: 8 },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  infoText: { fontSize: 13, color: "#555555", marginLeft: 6 },
  bookNowButton: {
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FF5757",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22,
  },
  bookNowText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },

  amenitiesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  amenityBox: {
    flex: 1,
    marginRight: 8,
    height: 72,
    borderRadius: 16,
    backgroundColor: "#FDF2F2",//Here changed
    justifyContent: "center",
    alignItems: "center",
  },
  amenityText: {
    fontSize: 11,
    color: "#555555",
    marginTop: 6,
  },

  section: { marginTop: 16, marginHorizontal: 16 },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111111",
    marginLeft: 6,
  },
  sectionCard: {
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
  sectionBodyText: {
    fontSize: 13,
    color: "#555555",
    lineHeight: 18,
  },

  mapImage: {
    width: "100%",
    height: 160,
    borderRadius: 16,
    marginBottom: 8,
  },
  mapInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  mapVenueName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
    marginBottom: 2,
  },
  mapAddress: { fontSize: 12, color: "#777777", width: 260 },
  mapDistance: { fontSize: 12, color: "#777777" },

  ruleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  ruleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FF5757",
    marginTop: 6,
    marginRight: 8,
  },
  ruleText: {
    flex: 1,
    fontSize: 13,
    color: "#555555",
    lineHeight: 18,
  },

  reviewCard: {
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    elevation: 1,
  },
  reviewHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reviewName: { fontSize: 14, fontWeight: "600", color: "#111111" },
  reviewRatingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewStar: { color: "#FFB800", fontSize: 14, marginRight: 2 },
  reviewRatingText: { fontSize: 13, color: "#111111", fontWeight: "600" },
  reviewMeta: {
    fontSize: 11,
    color: "#999999",
    marginTop: 2,
    marginBottom: 4,
  },
  reviewBody: { fontSize: 13, color: "#555555" },
});
