
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function UpdateProjectScreen() {
  const [projects, setProjects] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadProjects() {
    try {
      const response = await fetch("/api/projects/list?user_id=1");
      const result = await response.json();

      if (result.success) {
        setProjects(result.data || []);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load projects");
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  function selectProject(item: any) {
    setSelected(item);
    setProjectName(item.project_name || "");
    setDescription(item.description || "");
  }

  function cancelEdit() {
    setSelected(null);
    setProjectName("");
    setDescription("");
  }

  async function updateProject() {
    if (!projectName.trim()) {
      Alert.alert("Validation", "Project name is required");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/projects/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1,
          project_id: selected.project_id,
          project_name: projectName,
          description,
        }),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert("Success", "Project updated successfully");
        cancelEdit();
        loadProjects();
      } else {
        Alert.alert("Failed", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update project");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell title="Update Project" subtitle="Edit project information">
      <SectionCard title="Select Project">
        {!selected && (
          <FlatList
            data={projects}
            keyExtractor={(item) => String(item.project_id)}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.empty}>No projects available</Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.project}
                onPress={() => selectProject(item)}
              >
                <Text style={styles.projectName}>{item.project_name}</Text>
                <Text style={styles.selectText}>Select to edit</Text>
              </TouchableOpacity>
            )}
          />
        )}

        {selected && (
          <View style={styles.form}>
            <Text style={styles.label}>Project Name</Text>

            <TextInput
              style={styles.input}
              value={projectName}
              onChangeText={setProjectName}
            />

            <Text style={styles.label}>Description</Text>

            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <TouchableOpacity
              style={styles.save}
              onPress={updateProject}
              disabled={saving}
            >
              <Text style={styles.buttonText}>
                {saving ? "Saving..." : "Save Changes"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancel}
              onPress={cancelEdit}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  project: {
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    marginBottom: 12,
  },
  projectName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
  },
  selectText: {
    color: "#2563EB",
    marginTop: 8,
  },
  empty: {
    padding: 25,
    textAlign: "center",
    color: "#9CA3AF",
  },
  form: {
    padding: 10,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 8,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  save: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancel: {
    padding: 14,
    alignItems: "center",
  },
  cancelText: {
    color: "#6B7280",
    fontWeight: "bold",
  },
});
