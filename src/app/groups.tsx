
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function GroupsScreen() {
  const router = useRouter();

  return (
    <AppShell
      title="Groups"
      subtitle="Organize project members into groups"
    >
      <SectionCard title="Group Management">
        <View style={styles.container}>
          <Text style={styles.description}>
            Create and manage groups, projects, tasks,
            and team discussions.
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.createButton]}
            onPress={() => router.push("/groups/add")}
          >
            <Text style={styles.buttonTitle}>+ Create Group</Text>
            <Text style={styles.buttonDescription}>
              Create a new project group
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.readButton]}
            onPress={() => router.push("/groups/list")}
          >
            <Text style={styles.buttonTitle}>View Groups</Text>
            <Text style={styles.buttonDescription}>
              View groups and their projects, tasks and discussions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.updateButton]}
            onPress={() => router.push("/groups/update")}
          >
            <Text style={styles.buttonTitle}>Update Group</Text>
            <Text style={styles.buttonDescription}>
              Change group information
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={() => router.push("/groups/delete")}
          >
            <Text style={styles.buttonTitle}>Delete Group</Text>
            <Text style={styles.buttonDescription}>
              Remove an existing group
            </Text>
          </TouchableOpacity>
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  description: {
    color: "#6B7280",
    marginBottom: 20,
    lineHeight: 22,
  },
  button: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },
  createButton: {
    backgroundColor: "#2563EB",
  },
  readButton: {
    backgroundColor: "#059669",
  },
  updateButton: {
    backgroundColor: "#F59E0B",
  },
  deleteButton: {
    backgroundColor: "#DC2626",
  },
  buttonTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  buttonDescription: {
    color: "#FFFFFF",
    marginTop: 6,
    opacity: 0.9,
  },
});
