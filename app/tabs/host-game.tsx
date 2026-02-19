// app/host-game.tsx
import React, { useState } from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

type AccessType = "public" | "private";
type SkillLevel = "beginner" | "intermediate" | "pro";
type ActivityType = "regular" | "coaching" | "tournament";
type PaymentType = "free" | "pay";

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (d: Date) =>
  d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

const HostGameScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const initialSport = (params.sport as string) || "";

  const [sport] = useState<string>(initialSport);
  const [location, setLocation] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [accessType, setAccessType] = useState<AccessType>("public");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>("beginner");
  const [activityType, setActivityType] = useState<ActivityType>("regular");
  const [paymentType, setPaymentType] = useState<PaymentType>("free");
  const [playersCount, setPlayersCount] = useState<number>(10);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const onChangeDate = (_: any, date?: Date) => {
    if (Platform.OS !== "ios") setShowDatePicker(false);
    if (date) setSelectedDate(date);
  };

  const onChangeStart = (_: any, date?: Date) => {
    if (Platform.OS !== "ios") setShowStartPicker(false);
    if (date) setStartTime(date);
  };

  const onChangeEnd = (_: any, date?: Date) => {
    if (Platform.OS !== "ios") setShowEndPicker(false);
    if (date) setEndTime(date);
  };

  const handleBack = () => router.back();

  const incrementPlayers = () => setPlayersCount((prev) => prev + 1);
  const decrementPlayers = () =>
    setPlayersCount((prev) => (prev > 2 ? prev - 1 : prev));

  const openSportSelect = () => {
    router.push("/host-game/select-sport");
  };

  const openConfirmation = () => {
    router.push({
      pathname: "/host-game/Confirmation-screen",
      params: {
        sport: sport || "Football",
        location,
        date: selectedDate ? formatDate(selectedDate) : "",
        startTime: startTime ? formatTime(startTime) : "",
        endTime: endTime ? formatTime(endTime) : "",
        accessType,
        skillLevel,
        activityType,
        paymentType,
        playersCount: String(playersCount),
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Feather name="arrow-left" size={20} color="#111111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Host Game</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Select Sport */}
        <Text style={styles.label}>
          Select Sport <Text style={styles.required}>*</Text>
        </Text>
        <TouchableOpacity style={styles.selectCard} onPress={openSportSelect}>
          <View style={styles.selectLeft}>
            <View style={styles.iconCircle}>
              <Feather name="award" size={18} color="#FF5757" />
            </View>
            <Text
              style={[
                styles.selectPlaceholder,
                sport && { color: "#111111", fontWeight: "500" },
              ]}
            >
              {sport || "Choose your sport"}
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color="#C0C0C0" />
        </TouchableOpacity>

        {/* Location */}
        <Text style={styles.label}>
          Select Location <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.inputCard}>
          <TextInput
            style={styles.textInputAlone}
            placeholder="Enter location text"
            placeholderTextColor="#B0B0B0"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* Date */}
        <Text style={styles.label}>Select Date</Text>
        <View style={styles.chipRow}>
          <TouchableOpacity
            style={styles.chipLarge}
            onPress={() => setSelectedDate(new Date())}
          >
            <Text style={styles.chipLargeText}>Today</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.chipLarge}
            onPress={() => {
              const d = new Date();
              d.setDate(d.getDate() + 1);
              setSelectedDate(d);
            }}
          >
            <Text style={styles.chipLargeText}>Tomorrow</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.selectCard}
          onPress={() => setShowDatePicker(true)}
        >
          <Text
            style={[
              styles.selectPlaceholder,
              selectedDate && { color: "#111111" },
            ]}
          >
            {selectedDate ? formatDate(selectedDate) : "Select from calendar"}
          </Text>
          <Feather name="calendar" size={18} color="#C0C0C0" />
        </TouchableOpacity>

        {/* Game Time */}
        <Text style={styles.label}>
          Game Time <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.timeRow}>
          <TouchableOpacity
            style={styles.timeChip}
            onPress={() => setShowStartPicker(true)}
          >
            <Text style={styles.timeLabel}>Start Time</Text>
            <Text style={styles.timeValue}>
              {startTime ? formatTime(startTime) : "Select time"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.timeChip}
            onPress={() => setShowEndPicker(true)}
          >
            <Text style={styles.timeLabel}>End Time</Text>
            <Text style={styles.timeValue}>
              {endTime ? formatTime(endTime) : "Select time"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Activity Access */}
        <Text style={styles.label}>Activity Access</Text>
        <View style={styles.chipRow}>
          <TouchableOpacity
            style={[
              styles.toggleChip,
              accessType === "public" && styles.toggleChipActive,
            ]}
            onPress={() => setAccessType("public")}
          >
            <Feather
              name="globe"
              size={14}
              color={accessType === "public" ? "#FFFFFF" : "#777777"}
            />
            <Text
              style={[
                styles.toggleChipText,
                accessType === "public" && styles.toggleChipTextActive,
              ]}
            >
              Public
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleChip,
              accessType === "private" && styles.toggleChipActive,
            ]}
            onPress={() => setAccessType("private")}
          >
            <Feather
              name="lock"
              size={14}
              color={accessType === "private" ? "#FFFFFF" : "#777777"}
            />
            <Text
              style={[
                styles.toggleChipText,
                accessType === "private" && styles.toggleChipTextActive,
              ]}
            >
              Private
            </Text>
          </TouchableOpacity>
        </View>

        {/* Game Skill Level */}
        <Text style={styles.label}>Game Skill Level</Text>
        <View style={styles.chipRow}>
          <TouchableOpacity
            style={[
              styles.skillChip,
              skillLevel === "beginner" && styles.skillChipActive,
            ]}
            onPress={() => setSkillLevel("beginner")}
          >
            <Text
              style={[
                styles.skillChipText,
                skillLevel === "beginner" && styles.skillChipTextActive,
              ]}
            >
              Beginner
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.skillChip,
              skillLevel === "intermediate" && styles.skillChipActive,
            ]}
            onPress={() => setSkillLevel("intermediate")}
          >
            <Text
              style={[
                styles.skillChipText,
                skillLevel === "intermediate" && styles.skillChipTextActive,
              ]}
            >
              Intermediate
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.skillChip,
              skillLevel === "pro" && styles.skillChipActive,
            ]}
            onPress={() => setSkillLevel("pro")}
          >
            <Text
              style={[
                styles.skillChipText,
                skillLevel === "pro" && styles.skillChipTextActive,
              ]}
            >
              Pro
            </Text>
          </TouchableOpacity>
        </View>

        {/* Activity Type */}
        <Text style={styles.label}>Activity Type</Text>

        <TouchableOpacity
          style={[
            styles.activityCard,
            activityType === "regular" && styles.activityCardActive,
          ]}
          onPress={() => setActivityType("regular")}
        >
          <View style={styles.activityLeft}>
            <Feather
              name="repeat"
              size={18}
              color={activityType === "regular" ? "#FF5757" : "#777777"}
            />
            <View style={styles.activityTextBlock}>
              <Text style={styles.activityTitle}>Regular</Text>
              <Text style={styles.activitySubtitle}>Casual game for fun</Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.activityCard,
            activityType === "coaching" && styles.activityCardActive,
          ]}
          onPress={() => setActivityType("coaching")}
        >
          <View style={styles.activityLeft}>
            <Feather
              name="user-check"
              size={18}
              color={activityType === "coaching" ? "#FF5757" : "#777777"}
            />
            <View style={styles.activityTextBlock}>
              <Text style={styles.activityTitle}>Coaching</Text>
              <Text style={styles.activitySubtitle}>
                Learn &amp; improve skills
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.activityCard,
            activityType === "tournament" && styles.activityCardActive,
          ]}
          onPress={() => setActivityType("tournament")}
        >
          <View style={styles.activityLeft}>
            <Feather
              name="award"
              size={18}
              color={activityType === "tournament" ? "#FF5757" : "#777777"}
            />
            <View style={styles.activityTextBlock}>
              <Text style={styles.activityTitle}>Tournament</Text>
              <Text style={styles.activitySubtitle}>Competitive match</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Payment Type */}
        <Text style={styles.label}>Payment Type</Text>
        <View style={styles.chipRow}>
          <TouchableOpacity
            style={[
              styles.paymentChip,
              paymentType === "free" && styles.paymentChipActive,
            ]}
            onPress={() => setPaymentType("free")}
          >
            <Text
              style={[
                styles.paymentChipText,
                paymentType === "free" && styles.paymentChipTextActive,
              ]}
            >
              Free
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.paymentChip,
              paymentType === "pay" && styles.paymentChipActive,
            ]}
            onPress={() => setPaymentType("pay")}
          >
            <Text
              style={[
                styles.paymentChipText,
                paymentType === "pay" && styles.paymentChipTextActive,
              ]}
            >
              Pay &amp; Join
            </Text>
          </TouchableOpacity>
        </View>

        {/* Players */}
        <Text style={styles.label}>Total Number of Players</Text>
        <View style={styles.playersRow}>
          <TouchableOpacity
            style={styles.playerStepButton}
            onPress={decrementPlayers}
          >
            <Text style={styles.playerStepText}>-</Text>
          </TouchableOpacity>

          <View style={styles.playersCenter}>
            <Text style={styles.playersNumber}>{playersCount}</Text>
            <Text style={styles.playersLabel}>Players</Text>
          </View>

          <TouchableOpacity
            style={styles.playerStepButton}
            onPress={incrementPlayers}
          >
            <Text style={styles.playerStepText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Important */}
        <View style={styles.importantCard}>
          <View style={styles.importantHeader}>
            <Feather name="info" size={16} color="#FF5757" />
            <Text style={styles.importantTitle}>Important</Text>
          </View>
          <Text style={styles.importantText}>
            You’ll be responsible for coordinating with all players and
            managing the match. Make sure all details are correct before
            hosting.
          </Text>
        </View>

        {/* Create game */}
        <TouchableOpacity style={styles.continueButton} onPress={openConfirmation}>
          <Text style={styles.continueText}>Create Game</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}
      {showStartPicker && (
        <DateTimePicker
          value={startTime || new Date()}
          mode="time"
          display="default"
          onChange={onChangeStart}
        />
      )}
      {showEndPicker && (
        <DateTimePicker
          value={endTime || new Date()}
          mode="time"
          display="default"
          onChange={onChangeEnd}
        />
      )}
    </SafeAreaView>
  );
};

export default HostGameScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1 },
  contentContainer: { paddingHorizontal: 16, paddingBottom: 24 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#111111" },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111111",
    marginTop: 16,
    marginBottom: 6,
  },
  required: { color: "#FF5757" },
  selectCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectLeft: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFE9EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  selectPlaceholder: {
    fontSize: 13,
    color: "#777777",
  },
  inputCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  textInputAlone: { fontSize: 13, color: "#111111" },
  chipRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  chipLarge: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingVertical: 10,
    alignItems: "center",
    marginRight: 8,
  },
  chipLargeText: {
    fontSize: 13,
    color: "#555555",
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeChip: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  timeLabel: { fontSize: 11, color: "#999999", marginBottom: 4 },
  timeValue: { fontSize: 13, color: "#111111" },
  toggleChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    marginRight: 8,
  },
  toggleChipActive: { backgroundColor: "#FF5757" },
  toggleChipText: {
    fontSize: 13,
    color: "#777777",
    marginLeft: 6,
  },
  toggleChipTextActive: { color: "#FFFFFF", fontWeight: "600" },
  skillChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    marginRight: 8,
  },
  skillChipActive: {
    backgroundColor: "#FFECEC",
    borderWidth: 1,
    borderColor: "#FF5757",
  },
  skillChipText: { fontSize: 13, color: "#555555" },
  skillChipTextActive: { color: "#FF5757", fontWeight: "600" },
  activityCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 8,
  },
  activityCardActive: {
    borderColor: "#FF5757",
    backgroundColor: "#FFECEC",
  },
  activityLeft: { flexDirection: "row", alignItems: "center" },
  activityTextBlock: { marginLeft: 10 },
  activityTitle: { fontSize: 13, fontWeight: "600", color: "#111111" },
  activitySubtitle: { fontSize: 11, color: "#777777", marginTop: 2 },
  paymentChip: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    alignItems: "center",
    paddingVertical: 10,
    marginRight: 8,
  },
  paymentChipActive: {
    backgroundColor: "#FF5757",
    borderColor: "#FF5757",
  },
  paymentChipText: { fontSize: 13, color: "#777777" },
  paymentChipTextActive: { color: "#FFFFFF", fontWeight: "600" },
  playersRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  playerStepButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  playerStepText: { fontSize: 20, color: "#111111" },
  playersCenter: {
    flex: 1,
    alignItems: "center",
  },
  playersNumber: { fontSize: 20, fontWeight: "700", color: "#111111" },
  playersLabel: { fontSize: 11, color: "#777777", marginTop: 2 },
  importantCard: {
    marginTop: 20,
    borderRadius: 16,
    backgroundColor: "#FFECEC",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  importantHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  importantTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF5757",
    marginLeft: 6,
  },
  importantText: {
    fontSize: 12,
    color: "#777777",
    lineHeight: 18,
  },
  continueButton: {
    marginTop: 20,
    borderRadius: 24,
    backgroundColor: "#FF5757",
    paddingVertical: 12,
    alignItems: "center",
  },
  continueText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
