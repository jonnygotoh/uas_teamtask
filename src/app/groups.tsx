
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function GroupsScreen() {
  return (
    <AppShell title="Groups" subtitle="Manage your project groups">
      <SectionCard title="Group Management">
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/groups/add")}
          >
            <Text style={styles.buttonText}>+ Add Group</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondary]}
            onPress={() => router.push("/groups/list")}
          >
            <Text style={styles.buttonText}>View Groups</Text>
          </TouchableOpacity>
        </View>
      </SectionCard>

      <SectionCard title="About Groups">
        <Text style={styles.description}>
          Create and manage groups, assign projects and organize team tasks.
        </Text>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  secondary: {
    backgroundColor: "#475569",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },
  description: {
    color: "#64748b",
    fontSize: 14,
    lineHeight: 22,
  },
});
