
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function ProfileScreen() {
  return (
    <AppShell
      title="Profile"
      subtitle="Manage your personal account"
    >
      <SectionCard title="My Profile">
        <View style={styles.empty}>
          <Text style={styles.symbol}>◉</Text>
          <Text style={styles.title}>User Profile</Text>
          <Text style={styles.description}>
            Manage your account information, profile
            details and personal preferences.
          </Text>
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: "center",
    padding: 40,
  },
  symbol: {
    fontSize: 45,
    color: "#2563EB",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 15,
  },
  description: {
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 10,
    maxWidth: 400,
    lineHeight: 22,
  },
});
