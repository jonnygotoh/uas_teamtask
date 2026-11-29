
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export function StatCard({
  title,
  value,
  description,
  color,
  symbol,
}: {
  title: string;
  value: string | number;
  description: string;
  color: string;
  symbol: string;
}) {
  return (
    <View style={styles.statCard}>
      <View
        style={[
          styles.statIcon,
          { backgroundColor: color + "18" },
        ]}
      >
        <Text style={[styles.statSymbol, { color }]}>
          {symbol}
        </Text>
      </View>

      <Text style={styles.statTitle}>{title}</Text>

      <Text style={styles.statValue}>{value}</Text>

      <Text style={styles.statDescription}>
        {description}
      </Text>
    </View>
  );
}

export function SectionCard({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {action}
      </View>

      {children}
    </View>
  );
}

export function ActionButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.actionButton}
      onPress={onPress}
    >
      <Text style={styles.actionButtonText}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function Badge({
  text,
  color,
}: {
  text: string;
  color: string;
}) {
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: color + "18" },
      ]}
    >
      <Text style={[styles.badgeText, { color }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 22,
    flex: 1,
    minWidth: 180,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  statSymbol: {
    fontSize: 21,
    fontWeight: "bold",
  },
  statTitle: {
    fontSize: 13,
    color: "#6B7280",
  },
  statValue: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 8,
  },
  statDescription: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 7,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 22,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
  },
  actionButton: {
    backgroundColor: "#2563EB",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 13,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "bold",
  },
});
