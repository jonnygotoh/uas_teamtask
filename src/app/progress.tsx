
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function ProgressScreen() {
  return (
    <AppShell
      title="Progress"
      subtitle="Monitor task progress and activity"
    >
      <SectionCard title="Progress Tracking">
        <View style={styles.empty}>
          <Text style={styles.symbol}>▥</Text>
          <Text style={styles.title}>Progress Tracking</Text>
          <Text style={styles.description}>
            Monitor task progress, view updates and
            track development history.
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
    color: "#7C3AED",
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
