// app/tabs/home.tsx
import {
  AntDesign,
  Feather,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type SportFilter = "All" | "Football" | "Cricket" | "Badminton";

type Venue = {
  id: string;
  sport: SportFilter;
  name: string;
  distance: string;
  price: string;
  rating: number;
  image: any;
};

type Gym = {
  id: string;
  name: string;
  distance: string;
  users: string;
  priceMonthly: string;
  priceHourly: string;
  rating: number;
  image: any;
};

const VENUES: Venue[] = [
  {
    id: "tennis-1",
    sport: "Football",
    name: "David Anthony Grounds",
    distance: "0.7 km · Miyapur",
    price: "₹600/hour",
    rating: 4.8,
    image: require("../../assets/images/card-tennis.png"),
  },
  {
    id: "cricket-1",
    sport: "Cricket",
    name: "Allison Cricket Nets",
    distance: "2.0 km · Kukatpally",
    price: "₹1200/hour",
    rating: 5.0,
    image: require("../../assets/images/card-cricket.png"),
  },
  {
    id: "football-1",
    sport: "Football",
    name: "City Football Arena",
    distance: "1.2 km · Miyapur",
    price: "₹900/hour",
    rating: 4.6,
    image: require("../../assets/images/card-football.png"),
  },
];

const GYMS: Gym[] = [
  {
    id: "gym-1",
    name: "Jacob’s Fitness Hub",
    distance: "0.7 km · Miyapur",
    users: "100+",
    priceMonthly: "₹2499/month",
    priceHourly: "₹400/hour",
    rating: 4.8,
    image: require("../../assets/images/card-gym.png"),
  },
  {
    id: "gym-2",
    name: "Alex Fitness Club",
    distance: "1.2 km · Miyapur",
    users: "125+",
    priceMonthly: "₹1499/month",
    priceHourly: "₹200/hour",
    rating: 4.1,
    image: require("../../assets/images/Gym-2-Card.png"),
  },
];

const handleHostMatch = () => {
    console.log("Host Match tapped");
  };

  const handleJoinMatch = () => {
    console.log("Join Match tapped");
  };

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const [selectedSport, setSelectedSport] = useState<SportFilter>("All");

  const filteredVenues = useMemo(() => {
    if (selectedSport === "All") return VENUES;
    return VENUES.filter((v) => v.sport === selectedSport);
  }, [selectedSport]);

  const renderVenueCard = (item: Venue) => (
    <View key={item.id} style={styles.card}>
      <Image source={item.image} style={styles.cardImage} />

      <View style={styles.cardTagPill}>
        <Text style={styles.cardTagText}>{item.sport}</Text>
      </View>

      <View style={styles.cardHeartCircle}>
        <Feather name="heart" size={14} color="#FF5757" />
      </View>

      <View style={styles.cardBody}>
        {/* title + rating */}
        <View style={styles.cardTopRow}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.cardRatingStar}>★</Text>
            <Text style={styles.cardRatingText}>{item.rating.toFixed(1)}</Text>
          </View>
        </View>

        {/* location */}
        <View style={[styles.cardLocationRow, { marginTop: 6 }]}>
          <Feather name="map-pin" size={12} color="#777777" />
          <Text style={styles.cardSubtitle}>{item.distance}</Text>
        </View>

        {/* price bottom-left */}
        <View style={{ marginTop: 10 }}>
          <Text style={styles.cardPrice}>{item.price}</Text>
        </View>
      </View>
    </View>
  );

  const renderGymCard = (item: Gym) => {
    const hourlyNumber = item.priceHourly.replace("/hour", "");

    return (
      <View key={item.id} style={styles.card}>
        <Image source={item.image} style={styles.cardImage} />

        <View style={styles.cardHeartCircle}>
          <Feather name="heart" size={14} color="#FF5757" />
        </View>

        <View style={styles.cardBody}>
          {/* title + rating */}
          <View style={styles.cardTopRow}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.cardRatingStar}>★</Text>
              <Text style={styles.cardRatingText}>{item.rating.toFixed(1)}</Text>
            </View>
          </View>

          {/* location + users */}
          <View style={styles.cardMetaRow}>
            <View style={styles.cardLocationRow}>
              <Feather name="map-pin" size={12} color="#777777" />
              <Text style={styles.cardSubtitle}>{item.distance}</Text>
            </View>
            <View style={styles.usersRow}>
              <Feather name="users" size={12} color="#777777" />
              <Text style={styles.cardUsers}>{item.users}</Text>
            </View>
          </View>

          {/* accessories exactly one row */}
          <View style={styles.accessoriesRow}>
            <View style={styles.accessoryItem}>
              <MaterialCommunityIcons
                name="dumbbell"
                size={12}
                color="#FF5757"
              />
              <Text style={styles.accessoryText}>Weights</Text>
            </View>
            <View style={styles.accessoryItem}>
              <MaterialCommunityIcons
                name="heart-pulse"
                size={12}
                color="#FF5757"
              />
              <Text style={styles.accessoryText}>Cardio</Text>
            </View>
            <View style={styles.accessoryItem}>
              <MaterialCommunityIcons name="locker" size={12} color="#FF5757" />
              <Text style={styles.accessoryText}>Locker</Text>
            </View>
            <View style={styles.accessoryItem}>
              <MaterialCommunityIcons name="flash" size={12} color="#FF5757" />
              <Text style={styles.accessoryText}>AC</Text>
            </View>
          </View>

          {/* prices bottom row */}
          <View style={styles.cardFooterRow}>
            <Text style={styles.cardPrice}>{item.priceMonthly}</Text>

            <View style={styles.hourlyWrapper}>
              <Text style={styles.cardPriceNumber}>{hourlyNumber}</Text>
              <Text style={styles.cardPerUnit}>/hour</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderSportIcon = (sport: SportFilter) => {
    if (sport === "Football") return <Text style={styles.sportEmoji}>⚽</Text>;
    if (sport === "Cricket") return <Text style={styles.sportEmoji}>🏏</Text>;
    if (sport === "Badminton") return <Text style={styles.sportEmoji}>🏸</Text>;
    return <Text style={styles.sportEmoji}>🎯</Text>;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          {/* Left side */}
          <View style={styles.headerLeft}>
            <View style={styles.greetingRow}>
              <Text style={styles.greeting}>Hello, </Text>
              <Text style={styles.greetingName}>Dhaunsh</Text>
            </View>
            <Text style={styles.welcomeBack}>Welcome Back!</Text>

            <View style={styles.headerLocationRow}>
              <Feather name="map-pin" size={12} color="#FF5757" />
              <Text style={styles.locationText}>Miyapur, Hyderabad</Text>
            </View>
          </View>

          {/* Right column: bell + avatar + coins */}
          <View style={styles.headerRightColumn}>
            <View style={styles.headerRightTopRow}>
              <TouchableOpacity style={styles.bellButton} onPress={() => router.push("/user/notifications")}>
                <AntDesign name="bell" size={20} color="#111111" />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push("/user/profile")}>
                <Image
                  source={require("../../assets/images/avatar-image.png")}
                  style={styles.avatar}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.pointsPill}>
              <MaterialCommunityIcons
                name="currency-inr"
                size={16}
                color="#FF5757"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.pointsText}>259 Points</Text>
            </View>
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color="#A9A9A9" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by sports or venue..."
            placeholderTextColor="#A9A9A9"
          />
          <TouchableOpacity style={styles.searchIconButton}>
            <Feather name="mic" size={18} color="#000000ff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchIconButton}>
            <Feather name="sliders" size={18} color="#000000ff" />
          </TouchableOpacity>
        </View>

        {/* Sport filter chips – horizontal scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sportsScrollContent}
        >
          {(["All", "Football", "Cricket", "Badminton"] as SportFilter[]).map(
            (sport) => {
              const active = selectedSport === sport;
              return (
                <TouchableOpacity
                  key={sport}
                  style={[
                    styles.sportChip,
                    active && styles.sportChipActive,
                  ]}
                  onPress={() => setSelectedSport(sport)}
                >
                  {renderSportIcon(sport)}
                  <Text
                    style={[
                      styles.sportChipText,
                      active && styles.sportChipTextActive,
                    ]}
                  >
                    {sport}
                  </Text>
                </TouchableOpacity>
              );
            }
          )}
        </ScrollView>
       
       {/* ====================== */}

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
        
        {/* ====================== */}

        {/* Vector sport banner */}
        <Image
          source={require("../../assets/images/vector-sport-banner.png")}
          style={styles.vectorBanner}
        />

        {/* Nearby Venues */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Nearby Venue&apos;s</Text>
          <Text style={styles.sectionLink}>See All &gt;</Text>
        </View>

        {filteredVenues.map(renderVenueCard)}

        {/* Nearby Gyms */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Nearby Gym&apos;s</Text>
          <Text style={styles.sectionLink}>See All &gt;</Text>
        </View>

        {GYMS.map(renderGymCard)}

        {/* Bottom promo banner */}
        <Image
          source={require("../../assets/images/bottom-banner.png")}
          style={styles.bottomBanner}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 24 },

  /* Header */
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerLeft: { flex: 1 },
  greetingRow: { flexDirection: "row", alignItems: "center" },
  greeting: { fontSize: 16, fontWeight: "500", color: "#111111" },
  greetingName: { fontSize: 16, fontWeight: "700", color: "#FF5757" },
  welcomeBack: { fontSize: 12, color: "#777777", marginTop: 2 },
  headerLocationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  locationText: { fontSize: 12, color: "#000000ff", marginLeft: 4 },
  headerRightColumn: { alignItems: "flex-end" },
  headerRightTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 8,
  },
  
  bellButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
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
  avatar: { width: 32, height: 32, borderRadius: 16 },
  pointsPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#FFE7E7",
  },
  pointsText: { fontSize: 12, color: "#FF5757", fontWeight: "600" },

  /* Search */
  searchBar: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#222222",
    marginHorizontal: 8,
  },
  searchIconButton: { marginLeft: 6 },

  /* Sport chips */
  sportsScrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  sportChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    marginRight: 8,
  },
  sportChipActive: { backgroundColor: "#FFECEC" },
  sportEmoji: { fontSize: 16, marginRight: 4 },
  sportChipText: { fontSize: 13, color: "#555555" },
  sportChipTextActive: { color: "#FF5757", fontWeight: "600" },

  /* Banner */
  vectorBanner: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    height: 100,
    width: "100%",
    resizeMode: "cover",
  },

  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 8,
    marginTop: 4,
  },
  sectionTitle: { fontSize: 15, fontWeight: "600", color: "#111111" },
  sectionLink: { fontSize: 12, color: "#FF5757" },

  /* Cards */
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  cardImage: { width: "100%", height: 150 },
  cardTagPill: {
    position: "absolute",
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#FF5757",
  },
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 10,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 18,
    overflow: "hidden",
    height: 120,
    marginRight: 8,
    backgroundColor: "#00000010",
  },
  cardTagText: { color: "#FFFFFF", fontSize: 11, fontWeight: "600" },
  cardHeartCircle: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  cardBody: { paddingHorizontal: 14, paddingVertical: 10 },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 8,
  },
  cardTitle: { fontSize: 14, fontWeight: "600", color: "#111111" },
  ratingRow: { flexDirection: "row", alignItems: "center" },
  cardRatingStar: { color: "#FFC107", fontSize: 14, marginRight: 4 },
  cardRatingText: { fontSize: 13, color: "#111111", fontWeight: "600" },
  cardLocationRow: { flexDirection: "row", alignItems: "center" },
  cardSubtitle: { fontSize: 12, color: "#777777", marginLeft: 4 },
  usersRow: { flexDirection: "row", alignItems: "center" },
  cardUsers: { fontSize: 12, color: "#777777", marginLeft: 4 },
  cardFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  cardPrice: { fontSize: 13, fontWeight: "600", color: "#FF5757" },
  hourlyWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  cardPriceNumber: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF5757",
  },
  cardPerUnit: {
    fontSize: 12,
    color: "#000000",
    marginLeft: 2,
  },
  accessoriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  accessoryItem: { flexDirection: "row", alignItems: "center" },
  accessoryText: { fontSize: 11, color: "#555555", marginLeft: 4 },

  bottomBanner: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 24,
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
});
