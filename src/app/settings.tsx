
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function SettingsScreen() {
  return (
    <AppShell
      title="Settings"
      subtitle="Application and account settings"
    >
      <SectionCard title="Settings">
        <View style={styles.empty}>
          <Text style={styles.symbol}>⚙</Text>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.description}>
            Application settings and account preferences
            will be available here.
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
    color: "#64748B",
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
