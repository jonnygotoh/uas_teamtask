
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function DiscussionsScreen() {
  return (
    <AppShell
      title="Discussion"
      subtitle="Communicate with your project team"
    >
      <SectionCard title="Discussion Management">
        <View style={styles.container}>
          <Pressable
            style={styles.primary}
            onPress={() => router.push("/discussions/add")}
          >
            <Text style={styles.primaryText}>
              + Create Discussion Room
            </Text>
          </Pressable>

          <Pressable
            style={styles.secondary}
            onPress={() => router.push("/discussions/list")}
          >
            <Text style={styles.secondaryText}>
              View Discussion Rooms
            </Text>
          </Pressable>
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 15,
  },
  primary: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  secondary: {
    backgroundColor: "#E5E7EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryText: {
    color: "#1F2937",
    fontWeight: "bold",
  },
});
