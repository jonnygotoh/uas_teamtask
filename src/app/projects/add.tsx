
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function AddProjectScreen() {
  const router = useRouter();

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  async function createProject() {
    if (!projectName.trim()) {
      Alert.alert("Validation", "Project name is required");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/projects/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1,
          project_name: projectName,
          description,
        }),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert("Success", "Project created successfully");
        router.replace("/projects");
      } else {
        Alert.alert("Failed", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to connect to API");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell title="Add Project" subtitle="Create a new project">
      <SectionCard title="Project Information">
        <View style={styles.container}>
          <Text style={styles.label}>Project Name</Text>

          <TextInput
            style={styles.input}
            value={projectName}
            onChangeText={setProjectName}
            placeholder="Enter project name"
          />

          <Text style={styles.label}>Description</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter project description"
            multiline
          />

          <TouchableOpacity
            style={styles.primary}
            onPress={createProject}
            disabled={saving}
          >
            <Text style={styles.buttonText}>
              {saving ? "Saving..." : "Create Project"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondary}
            onPress={() => router.back()}
          >
            <Text style={styles.secondaryText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  label: {
    fontWeight: "bold",
    marginBottom: 8,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  primary: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  secondary: {
    padding: 14,
    alignItems: "center",
  },
  secondaryText: {
    color: "#6B7280",
    fontWeight: "bold",
  },
});
