
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function GroupsScreen() {
  return (
    <AppShell
      title="Groups"
      subtitle="Organize project members into groups"
    >
      <SectionCard title="Group Management">
        <View style={styles.empty}>
          <Text style={styles.symbol}>♧</Text>
          <Text style={styles.title}>Group Management</Text>
          <Text style={styles.description}>
            Create and manage groups inside your projects.
            Group data will be loaded from the API.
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
    color: "#16A34A",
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
