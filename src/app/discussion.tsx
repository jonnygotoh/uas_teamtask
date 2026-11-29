
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function DiscussionsScreen() {
  return (
    <AppShell
      title="Discussion"
      subtitle="Communicate with your project members"
    >
      <SectionCard title="Project Discussion">
        <View style={styles.empty}>
          <Text style={styles.symbol}>☰</Text>
          <Text style={styles.title}>Discussion</Text>
          <Text style={styles.description}>
            Share messages, discuss project updates and
            communicate with your team.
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
    color: "#EA580C",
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
