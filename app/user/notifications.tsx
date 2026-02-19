// app/user/notifications.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type NotificationType =
  | "booking"
  | "invitation"
  | "reward"
  | "tournament"
  | "reminder"
  | "feature";

type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timeAgo: string;
  isNew: boolean;
};

const NOTIFICATIONS: AppNotification[] = [
  {
    id: "1",
    type: "booking",
    title: "Booking Confirmed",
    message: "Your booking at Elite Football Arena is confirmed for Nov 1, 6:00 PM",
    timeAgo: "5m ago",
    isNew: true,
  },
  {
    id: "2",
    type: "invitation",
    title: "Match Invitation",
    message: "Amit invited you to join a football match tomorrow",
    timeAgo: "1h ago",
    isNew: true,
  },
  {
    id: "3",
    type: "reward",
    title: "Reward Earned!",
    message: "You earned 50 points for completing your booking",
    timeAgo: "2h ago",
    isNew: false,
  },
  {
    id: "4",
    type: "tournament",
    title: "Tournament Update",
    message: "City Championship registrations are now open",
    timeAgo: "5h ago",
    isNew: false,
  },
  {
    id: "5",
    type: "reminder",
    title: "Booking Reminder",
    message: "Your match starts in 24 hours at Ace Badminton Center",
    timeAgo: "1d ago",
    isNew: false,
  },
  {
    id: "6",
    type: "feature",
    title: "New Feature Available",
    message: "Check out our new team management features",
    timeAgo: "2d ago",
    isNew: false,
  },
];

const getIconForType = (type: NotificationType) => {
  switch (type) {
    case "booking":
      return (
        <MaterialCommunityIcons
          name="check-decagram"
          size={18}
          color="#FF5757"
        />
      );
    case "invitation":
      return (
        <MaterialCommunityIcons
          name="account-multiple-plus"
          size={18}
          color="#FF5757"
        />
      );
    case "reward":
      return (
        <MaterialCommunityIcons
          name="gift-outline"
          size={18}
          color="#777777"
        />
      );
    case "tournament":
      return (
        <MaterialCommunityIcons
          name="trophy-outline"
          size={18}
          color="#777777"
        />
      );
    case "reminder":
      return (
        <Feather name="clock" size={18} color="#777777" />
      );
    case "feature":
    default:
      return (
        <Feather name="star" size={18} color="#777777" />
      );
  }
};

const NotificationsScreen: React.FC = () => {
  const router = useRouter();

  const renderItem = ({ item }: { item: AppNotification }) => {
    const isHighlighted = item.isNew;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.notificationRow,
          isHighlighted && styles.notificationRowHighlighted,
        ]}
      >
        {/* Left icon circle */}
        <View
          style={[
            styles.iconCircle,
            isHighlighted && styles.iconCircleHighlighted,
          ]}
        >
          {getIconForType(item.type)}
        </View>

        {/* Middle text */}
        <View style={styles.textContainer}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text
            style={styles.notificationMessage}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {item.message}
          </Text>
        </View>

        {/* Right time + new dot */}
        <View style={styles.metaContainer}>
          <Text style={styles.timeAgoText}>{item.timeAgo}</Text>
          {item.isNew && <View style={styles.unreadDot} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Custom header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Feather name="arrow-left" size={20} color="#111111" />
        </TouchableOpacity>
        <View style={styles.headerTextBlock}>
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSubtitle}>
            View your notifications here
          </Text>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  headerTextBlock: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#777777",
    marginTop: 2,
  },

  notificationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
  },
  notificationRowHighlighted: {
    backgroundColor: "#FFF1F1",
  },
  separator: {
    height: 1,
    backgroundColor: "#F3F3F3",
  },

  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    marginRight: 12,
  },
  iconCircleHighlighted: {
    backgroundColor: "#FFEEEE",
  },

  textContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
  },
  notificationMessage: {
    fontSize: 12,
    color: "#777777",
    marginTop: 2,
  },

  metaContainer: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  timeAgoText: {
    fontSize: 11,
    color: "#999999",
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FF5757",
    marginTop: 6,
  },
});
