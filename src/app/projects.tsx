
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function ProjectsScreen() {
  const router = useRouter();

  return (
    <AppShell
      title="Projects"
      subtitle="Manage your workspace projects"
    >
      <SectionCard title="My Projects">
        <View style={styles.container}>
          <Text style={styles.description}>
            Manage your projects using the options below.
          </Text>

          {/* CREATE */}
          <TouchableOpacity
            style={[styles.button, styles.createButton]}
            onPress={() => router.push("/projects/add")}
          >
            <Text style={styles.buttonTitle}>+ Add Project</Text>
            <Text style={styles.buttonDescription}>
              Create a new project
            </Text>
          </TouchableOpacity>

          {/* READ */}
          <TouchableOpacity
            style={[styles.button, styles.readButton]}
            onPress={() => router.push("/projects/list")}
          >
            <Text style={styles.buttonTitle}>View Projects</Text>
            <Text style={styles.buttonDescription}>
              View all existing projects
            </Text>
          </TouchableOpacity>

          {/* UPDATE */}
          <TouchableOpacity
            style={[styles.button, styles.updateButton]}
            onPress={() => router.push("/projects/update")}
          >
            <Text style={styles.buttonTitle}>Update Project</Text>
            <Text style={styles.buttonDescription}>
              Edit project information
            </Text>
          </TouchableOpacity>

          {/* DELETE */}
          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={() => router.push("/projects/delete")}
          >
            <Text style={styles.buttonTitle}>Delete Project</Text>
            <Text style={styles.buttonDescription}>
              Remove an existing project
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
