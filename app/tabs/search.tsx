// app/tabs/search.tsx
import { Feather } from "@expo/vector-icons";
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
  name: string;
  sport: SportFilter;
  area: string;
  distanceKm: number;
  pricePerHour: number;
  rating: number;
  image: any;
};

// TODO: replace with backend data later
const VENUES: Venue[] = [
  {
    id: "abdul-tennis",
    name: "Abdul Tennis Courts",
    sport: "Football",
    area: "Kukatpally",
    distanceKm: 1.8,
    pricePerHour: 800,
    rating: 4.6,
    image: require("../../assets/images/card-tennis.png"),
  },
  {
    id: "elite-football-arena",
    name: "Elite Football Arena",
    sport: "Football",
    area: "Miyapur",
    distanceKm: 2.3,
    pricePerHour: 800,
    rating: 4.8,
    image: require("../../assets/images/card-football.png"),
  },
  {
    id: "allison-nets-1",
    name: "Allison Cricket Nets",
    sport: "Cricket",
    area: "Kukatpally",
    distanceKm: 2.0,
    pricePerHour: 1200,
    rating: 5.0,
    image: require("../../assets/images/card-cricket.png"),
  },
  {
    id: "allison-nets-2",
    name: "Allison Cricket Nets",
    sport: "Cricket",
    area: "Kukatpally",
    distanceKm: 2.0,
    pricePerHour: 1200,
    rating: 5.0,
    image: require("../../assets/images/card-cricket.png"),
  },
];

const SearchScreen: React.FC = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const [selectedSport, setSelectedSport] = useState<SportFilter>("All");

  const filteredVenues = useMemo(() => {
    const text = searchText.trim().toLowerCase();
    return VENUES.filter((venue) => {
      const matchesSport =
        selectedSport === "All" || venue.sport === selectedSport;
      const matchesText =
        text.length === 0 ||
        venue.name.toLowerCase().includes(text) ||
        venue.sport.toLowerCase().includes(text);
      return matchesSport && matchesText;
    });
  }, [searchText, selectedSport]);

  const handleVenuePress = (venue: Venue) => {
    router.push(`/venues/${venue.id}`);
  };

  const renderSportIcon = (sport: SportFilter) => {
    if (sport === "Football") return <Text style={styles.sportEmoji}>⚽</Text>;
    if (sport === "Cricket") return <Text style={styles.sportEmoji}>🏏</Text>;
    if (sport === "Badminton") return <Text style={styles.sportEmoji}>🏸</Text>;
    return <Text style={styles.sportEmoji}>🎯</Text>;
  };

  const renderVenueCard = (venue: Venue) => (
    <TouchableOpacity
      key={venue.id}
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => handleVenuePress(venue)}
    >
      <Image source={venue.image} style={styles.cardImage} />

      {/* sport pill */}
      <View style={styles.cardSportPill}>
        <Text style={styles.cardSportText}>{venue.sport}</Text>
      </View>

      {/* heart icon */}
      <View style={styles.cardHeartCircle}>
        <Feather name="heart" size={14} color="#FF5757" />
      </View>

      <View style={styles.cardBody}>
        {/* title + rating row */}
        <View style={styles.cardTopRow}>
          <Text style={styles.cardTitle}>{venue.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.cardRatingStar}>★</Text>
            <Text style={styles.cardRatingText}>{venue.rating.toFixed(1)}</Text>
          </View>
        </View>

        {/* location + price row (like design) */}
        <View style={styles.cardBottomRow}>
          <View style={styles.cardLocationRow}>
            <Feather name="map-pin" size={12} color="#777777" />
            <Text style={styles.cardSubtitle}>
              {venue.distanceKm.toFixed(1)} km · {venue.area}
            </Text>
          </View>

          <View style={styles.priceInlineRow}>
            <Text style={styles.cardPriceInline}>₹{venue.pricePerHour}</Text>
            <Text style={styles.cardPerUnitInline}>/hour</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: title + location */}
        <View style={styles.headerRow}>
          <Text style={styles.screenTitle}>Search Venue&apos;s</Text>
          <View style={styles.headerLocationRow}>
            <Feather name="map-pin" size={12} color="#FF5757" />
            <Text style={styles.headerLocationText}>Miyapur, Hyderabad</Text>
          </View>
        </View>

        {/* Search bar – same style as home */}
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color="#A9A9A9" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by sports or venue..."
            placeholderTextColor="#A9A9A9"
            value={searchText}
            onChangeText={setSearchText}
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

        {/* List of venues */}
        <View style={styles.listContainer}>
          {filteredVenues.map(renderVenueCard)}

          {filteredVenues.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No venues match this search yet.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },

  /* Header */
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },
  headerLocationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerLocationText: {
    fontSize: 12,
    color: "#FF5757",
    marginLeft: 4,
  },

  /* Search */
  searchBar: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 10,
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
  searchIconButton: {
    marginLeft: 6,
  },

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
  sportChipActive: {
    backgroundColor: "#FFECEC",
  },
  sportEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  sportChipText: {
    fontSize: 13,
    color: "#555555",
  },
  sportChipTextActive: {
    color: "#FF5757",
    fontWeight: "600",
  },

  /* List & cards */
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  card: {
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
  cardImage: {
    width: "100%",
    height: 150,
  },
  cardSportPill: {
    position: "absolute",
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#FF5757",
  },
  cardSportText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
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
  cardBody: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardRatingStar: {
    color: "#FFC107",
    fontSize: 14,
    marginRight: 4,
  },
  cardRatingText: {
    fontSize: 13,
    color: "#111111",
    fontWeight: "600",
  },
  cardBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  cardLocationRow: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#777777",
    marginLeft: 4,
  },
  priceInlineRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  cardPriceInline: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF5757",
  },
  cardPerUnitInline: {
    fontSize: 12,
    color: "#777777",
    marginLeft: 2,
  },

  emptyState: {
    marginTop: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 13,
    color: "#999999",
  },
});
