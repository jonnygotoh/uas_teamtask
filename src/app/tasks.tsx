
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function TasksScreen() {
  return (
    <AppShell
      title="Tasks"
      subtitle="Manage and assign project tasks"
    >
      <SectionCard title="Task Management">
        <View style={styles.empty}>
          <Text style={styles.symbol}>☑</Text>
          <Text style={styles.title}>Task Management</Text>
          <Text style={styles.description}>
            Create, assign, update and manage tasks
            across your projects.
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
    color: "#D97706",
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
