// app/users/my-wallet.tsx
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type WalletTab = "transactions" | "membership";

type WalletTransaction = {
  id: string;
  title: string;
  subtitle: string;
  dateTime: string;
  amount: number; // positive = credit, negative = debit
};

const AVAILABLE_BALANCE = 2450;
const TOTAL_SPENT = 12500;
const CASHBACK_EARNED = 4050;

const TRANSACTIONS: WalletTransaction[] = [
  {
    id: "t1",
    title: "Venue Booking",
    subtitle: "Elite Football Arena",
    dateTime: "Oct 26, 2025 · 10:30 AM",
    amount: -960,
  },
  {
    id: "t2",
    title: "Cashback Received",
    subtitle: "Applied coupon PLAY20",
    dateTime: "Oct 26, 2025 · 11:00 AM",
    amount: 240,
  },
  {
    id: "t3",
    title: "Tournament Entry",
    subtitle: "Summer Football League",
    dateTime: "Oct 20, 2025 · 9:00 AM",
    amount: -1000,
  },
  {
    id: "t4",
    title: "Money Added",
    subtitle: "Via UPI",
    dateTime: "Oct 19, 2025 · 06:30 PM",
    amount: 2500,
  },
];

const MyWalletScreen: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<WalletTab>("transactions");

  const handleBack = () => {
    router.back();
  };

  const handleAddMoney = () => {
    // later: open add-money flow
    console.log("Add money tapped");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Red header background */}
      <View style={styles.headerBackground}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Feather name="arrow-left" size={20} color="#111111" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Wallet</Text>
          <TouchableOpacity style={styles.headerIconButton}>
            <Feather name="credit-card" size={18} color="#FFFFFF" />
          </TouchableOpacity>

        </View>

        {/* Balance card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeaderRow}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Feather name="info" size={14} color="#FFE5E5" />
          </View>

          <Text style={styles.balanceValue}>₹{AVAILABLE_BALANCE.toLocaleString("en-IN")}</Text>

          <TouchableOpacity
            style={styles.addMoneyButton}
            onPress={handleAddMoney}
            activeOpacity={0.9}
          >
            <Text style={styles.addMoneyText}>+ Add Money</Text>
          </TouchableOpacity>
        </View>

        {/* Spent / Cashback cards */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconCircle}>
              <Feather name="trending-down" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.statLabel}>Total Spent</Text>
            <Text style={styles.statValue}>₹{TOTAL_SPENT.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIconCircle}>
              <Feather name="gift" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.statLabel}>Cashback Earned</Text>
            <Text style={styles.statValue}>₹{CASHBACK_EARNED.toLocaleString("en-IN")}</Text>
          </View>
        </View>
      </View>

      {/* Main content */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[
              styles.tabPill,
              activeTab === "transactions" && styles.tabPillActive,
            ]}
            onPress={() => setActiveTab("transactions")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "transactions" && styles.tabTextActive,
              ]}
            >
              Transactions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabPill,
              activeTab === "membership" && styles.tabPillActive,
            ]}
            onPress={() => setActiveTab("membership")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "membership" && styles.tabTextActive,
              ]}
            >
              Membership
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === "transactions" ? (
          <View>
            {TRANSACTIONS.map((tx) => {
              const isCredit = tx.amount > 0;
              const amountColor = isCredit ? "#20A953" : "#FF4D4D";
              const iconBg = isCredit ? "#E7F7EC" : "#FFE9EF";
              const iconName = isCredit ? "arrow-down-left" : "arrow-up-right";

              return (
                <View key={tx.id} style={styles.txCard}>
                  <View style={styles.txLeft}>
                    <View style={[styles.txIconCircle, { backgroundColor: iconBg }]}>
                      <Feather name={iconName as any} size={16} color={amountColor} />
                    </View>
                    <View style={styles.txTextBlock}>
                      <Text style={styles.txTitle}>{tx.title}</Text>
                      <Text style={styles.txSubtitle}>{tx.subtitle}</Text>
                      <Text style={styles.txDate}>{tx.dateTime}</Text>
                    </View>
                  </View>

                  <Text style={[styles.txAmount, { color: amountColor }]}>
                    {isCredit ? "+" : "-"}₹{Math.abs(tx.amount)}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.membershipPlaceholder}>
            <MaterialCommunityIcons
              name="crown-outline"
              size={32}
              color="#FFB800"
            />
            <Text style={styles.membershipTitle}>Membership coming soon</Text>
            <Text style={styles.membershipText}>
              Your SportyFia membership details and rewards will appear here.
            </Text>
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyWalletScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerBackground: {
    backgroundColor: "#FF5757",
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  headerIconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  balanceCard: {
    borderRadius: 20,
    backgroundColor: "#FF6C6C",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  balanceHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 12,
    color: "#FFE5E5",
  },
  balanceValue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  addMoneyButton: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    alignItems: "center",
  },
  addMoneyText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF5757",
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "#FF6C6C",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginRight: 10,
  },
  statIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FF8080",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statLabel: { fontSize: 12, color: "#FFE5E5" },
  statValue: { fontSize: 16, fontWeight: "600", color: "#FFFFFF", marginTop: 4 },
  container: {
    flex: 1,
    marginTop: 8,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  tabsContainer: {
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#F4F4F4",
    borderRadius: 24,
    padding: 4,
    marginBottom: 16,
  },
  tabPill: {
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tabPillActive: {
    backgroundColor: "#FF5757",
  },
  tabText: {
    fontSize: 12,
    color: "#777777",
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  txCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  txLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  txIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  txTextBlock: {
    flex: 1,
  },
  txTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
  },
  txSubtitle: {
    fontSize: 11,
    color: "#777777",
    marginTop: 2,
  },
  txDate: {
    fontSize: 11,
    color: "#B0B0B0",
    marginTop: 2,
  },
  txAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
  membershipPlaceholder: {
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingVertical: 24,
    alignItems: "center",
    marginTop: 8,
  },
  membershipTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
    marginTop: 8,
  },
  membershipText: {
    fontSize: 12,
    color: "#777777",
    textAlign: "center",
    marginTop: 4,
  },
});
