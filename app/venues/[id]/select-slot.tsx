// app/venues/[id]/select-slot.tsx
import { Feather } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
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

type VenueSummary = {
  id: string;
  name: string;
  sport: SportFilter;
  distanceKm: number;
  pricePerHour: number;
  rating: number;
  image: any;
};

type Slot = {
  time: string;
  available: boolean;
};

type DaySlots = {
  id: string;
  label: string;
  dateLabel: string;
  monthLabel: string;
  slots: Slot[];
};

const PRICE_PER_HOUR_FALLBACK = 1200;

const DAY_SLOTS: DaySlots[] = [
  {
    id: "2025-11-03",
    label: "Mon",
    dateLabel: "3",
    monthLabel: "Nov",
    slots: [
      { time: "06:00 AM", available: false },
      { time: "07:00 AM", available: true },
      { time: "08:00 AM", available: true },
      { time: "09:00 AM", available: true },
      { time: "10:00 AM", available: true },
      { time: "11:00 AM", available: false },
      { time: "12:00 PM", available: true },
      { time: "01:00 PM", available: true },
      { time: "02:00 PM", available: true },
      { time: "03:00 PM", available: true },
      { time: "04:00 PM", available: false },
      { time: "05:00 PM", available: true },
      { time: "06:00 PM", available: true },
      { time: "07:00 PM", available: true },
      { time: "08:00 PM", available: true },
      { time: "09:00 PM", available: false },
      { time: "10:00 PM", available: true },
    ],
  },
  {
    id: "2025-11-04",
    label: "Tue",
    dateLabel: "4",
    monthLabel: "Nov",
    slots: [
      { time: "06:00 AM", available: true },
      { time: "07:00 AM", available: true },
      { time: "08:00 AM", available: false },
      { time: "09:00 AM", available: true },
      { time: "10:00 AM", available: true },
      { time: "11:00 AM", available: true },
      { time: "12:00 PM", available: true },
      { time: "01:00 PM", available: true },
      { time: "02:00 PM", available: true },
      { time: "03:00 PM", available: false },
      { time: "04:00 PM", available: true },
      { time: "05:00 PM", available: true },
      { time: "06:00 PM", available: true },
      { time: "07:00 PM", available: true },
      { time: "08:00 PM", available: true },
      { time: "09:00 PM", available: true },
      { time: "10:00 PM", available: true },
    ],
  },
];

const SelectSlotScreen: React.FC = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const venue: VenueSummary = useMemo(
    () => ({
      id: id ?? "elite-football-arena",
      name: "Elite Football Arena",
      sport: "Football",
      distanceKm: 2.3,
      pricePerHour: PRICE_PER_HOUR_FALLBACK,
      rating: 4.8,
      image: require("../../../assets/images/card-football.png"), // 1) real picture
    }),
    [id]
  );

  const [selectedDayId, setSelectedDayId] = useState<string>(DAY_SLOTS[0].id);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const currentDay = useMemo(
    () => DAY_SLOTS.find((d) => d.id === selectedDayId) ?? DAY_SLOTS[0],
    [selectedDayId]
  );

  const toggleSlot = (time: string, available: boolean) => {
    if (!available) return;
    setSelectedSlots((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const totalPrice = venue.pricePerHour * selectedSlots.length;

  const handleBack = () => {
    router.back();
  };

  const handleEditSlots = () => {
    // for now just a placeholder; later can open a filter sheet
    console.log("Edit slots tapped");
  };

  const handleBookSlot = () => {
    if (selectedSlots.length === 0) return;
    router.push(`/venues/${venue.id}/summary`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Feather name="arrow-left" size={18} color="#111111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select date &amp; time</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Venue summary card */}
        <View style={styles.venueCard}>
          <Image source={venue.image} style={styles.venueImage} />
          <View style={styles.venueInfo}>
            <Text style={styles.venueName}>{venue.name}</Text>
            <Text style={styles.venueMeta}>
              Miyapur · {venue.distanceKm.toFixed(1)} km
            </Text>
            <View style={styles.sportChip}>
              <Text style={styles.sportChipText}>{venue.sport}</Text>
            </View>
          </View>
          <View style={styles.venueRight}>
            <Text style={styles.ratingText}>★ {venue.rating.toFixed(1)}</Text>

            {/* 2) price and /hour on one row */}
            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>₹{venue.pricePerHour}</Text>
              <Text style={styles.priceUnitInline}>/hour</Text>
            </View>
          </View>
        </View>

        {/* Select date */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            {/* 3) icon for Select Date */}
            <Feather name="calendar" size={16} color="#FF5757" />
            <Text style={styles.sectionLabel}>Select Date</Text>
          </View>

          <View style={styles.dateRow}>
            {DAY_SLOTS.map((day) => {
              const active = day.id === selectedDayId;
              return (
                <TouchableOpacity
                  key={day.id}
                  style={[
                    styles.datePill,
                    active && styles.datePillActive,
                  ]}
                  onPress={() => {
                    setSelectedDayId(day.id);
                    setSelectedSlots([]);
                  }}
                >
                  <Text
                    style={[
                      styles.dateLabel,
                      active && styles.dateLabelActive,
                    ]}
                  >
                    {day.label}
                  </Text>
                  <Text
                    style={[
                      styles.dateNumber,
                      active && styles.dateNumberActive,
                    ]}
                  >
                    {day.dateLabel}
                  </Text>
                  <Text
                    style={[
                      styles.dateMonth,
                      active && styles.dateMonthActive,
                    ]}
                  >
                    {day.monthLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Slots */}
        <View style={styles.section}>
          <View style={styles.slotsHeaderRow}>
            <View style={styles.sectionHeaderRow}>
              {/* 4) icon for Available Slots */}
              <Feather name="clock" size={16} color="#FF5757" />
              <Text style={styles.sectionLabel}>Available Slots</Text>
            </View>

            {/* 5) clickable "Slots" with edit icon */}
            <TouchableOpacity
              style={styles.slotsEditButton}
              onPress={handleEditSlots}
              activeOpacity={0.7}
            >
              <Feather name="edit-3" size={14} color="#FF5757" />
              <Text style={styles.slotsEditText}>Slots</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.slotsGrid}>
            {currentDay.slots.map((slot) => {
              const isSelected = selectedSlots.includes(slot.time);
              const disabled = !slot.available;
              return (
                <TouchableOpacity
                  key={slot.time}
                  style={[
                    styles.slotPill,
                    disabled && styles.slotPillDisabled,
                    isSelected && styles.slotPillSelected,
                  ]}
                  activeOpacity={disabled ? 1 : 0.8}
                  onPress={() => toggleSlot(slot.time, slot.available)}
                >
                  <Text
                    style={[
                      styles.slotText,
                      disabled && styles.slotTextDisabled,
                      isSelected && styles.slotTextSelected,
                    ]}
                  >
                    {slot.time}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom price bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomLabel}>
            Total Price · {selectedSlots.length || 0} Slot
            {selectedSlots.length === 1 ? "" : "s"}
          </Text>
          <Text style={styles.bottomPrice}>₹{totalPrice || 0}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.bottomButton,
            selectedSlots.length === 0 && styles.bottomButtonDisabled,
          ]}
          disabled={selectedSlots.length === 0}
          onPress={handleBookSlot}
        >
          <Text style={styles.bottomButtonText}>Book Slot</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SelectSlotScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 120,
  },

  /* Header */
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

  /* Venue summary */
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
  venueInfo: {
    flex: 1,
    justifyContent: "space-between",
  },
  venueName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
  },
  venueMeta: {
    fontSize: 12,
    color: "#777777",
  },
  sportChip: {
    alignSelf: "flex-start",
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "#F5F5F5",
  },
  sportChipText: {
    fontSize: 11,
    color: "#555555",
  },
  venueRight: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  ratingText: {
    fontSize: 12,
    color: "#FFB800",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 8,
  },
  priceValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FF5757",
  },
  priceUnitInline: {
    fontSize: 12,
    color: "#777777",
    marginLeft: 2,
  },

  /* Sections */
  section: {
    marginTop: 16,
    marginHorizontal: 16,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
    marginLeft: 6,
  },

  /* Dates */
  dateRow: {
    flexDirection: "row",
  },
  datePill: {
    width: 70,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingVertical: 8,
    marginRight: 8,
    alignItems: "center",
  },
  datePillActive: {
    backgroundColor: "#FF5757",
    borderColor: "#FF5757",
  },
  dateLabel: {
    fontSize: 12,
    color: "#777777",
  },
  dateLabelActive: {
    color: "#FFFFFF",
  },
  dateNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },
  dateNumberActive: {
    color: "#FFFFFF",
  },
  dateMonth: {
    fontSize: 11,
    color: "#777777",
  },
  dateMonthActive: {
    color: "#FFFFFF",
  },

  /* Slots */
  slotsHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  slotsEditButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  slotsEditText: {
    fontSize: 12,
    color: "#FF5757",
    marginLeft: 4,
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  slotPill: {
    width: "30%",
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingVertical: 10,
    alignItems: "center",
  },
  slotPillDisabled: {
    backgroundColor: "#F5F5F5",
    borderColor: "#F0F0F0",
  },
  slotPillSelected: {
    backgroundColor: "#FF5757",
    borderColor: "#FF5757",
  },
  slotText: {
    fontSize: 12,
    color: "#111111",
  },
  slotTextDisabled: {
    color: "#C0C0C0",
  },
  slotTextSelected: {
    color: "#FFFFFF",
  },

  /* Bottom bar */
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFECEC",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bottomLabel: {
    fontSize: 13,
    color: "#777777",
  },
  bottomPrice: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FF5757",
  },
  bottomButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: "#FF5757",
  },
  bottomButtonDisabled: {
    backgroundColor: "#FFB3B3",
  },
  bottomButtonText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
