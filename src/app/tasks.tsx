import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

export default function TasksScreen() {
  const router = useRouter();

  return (
    <AppShell title="Tasks" subtitle="Manage your workspace tasks">
      <SectionCard title="Task Management">
        <View style={styles.container}>
          <Text style={styles.description}>
            Create, view, update and delete your tasks.
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.create]}
            onPress={() => router.push("/tasks/add")}
          >
            <Text style={styles.title}>+ Add Task</Text>
            <Text style={styles.subtitle}>Create a new task</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.read]}
            onPress={() => router.push("/tasks/list")}
          >
            <Text style={styles.title}>View Tasks</Text>
            <Text style={styles.subtitle}>View all available tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.update]}
            onPress={() => router.push("/tasks/update")}
          >
            <Text style={styles.title}>Update Task</Text>
            <Text style={styles.subtitle}>Edit task information</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.delete]}
            onPress={() => router.push("/tasks/delete")}
          >
            <Text style={styles.title}>Delete Task</Text>
            <Text style={styles.subtitle}>Remove an existing task</Text>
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
  create: {
    backgroundColor: "#2563EB",
  },
  read: {
    backgroundColor: "#059669",
  },
  update: {
    backgroundColor: "#F59E0B",
  },
  delete: {
    backgroundColor: "#DC2626",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#FFFFFF",
    marginTop: 6,
    opacity: 0.9,
  },
});