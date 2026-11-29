import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

type Project = {
  project_id: number;
  project_name: string;
};

export default function AddTaskScreen() {
  const router = useRouter();

  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState<number | null>(null);
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Pending");
  const [saving, setSaving] = useState(false);

  const user_id = 1;

  async function loadProjects() {
    try {
      const response = await fetch(
        `/api/projects/list?user_id=${user_id}`
      );

      const result = await response.json();

      if (result.success) {
        setProjects(result.data || []);
      }
    } catch (error) {
      console.error("Load project error:", error);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  async function createTask() {
    if (!taskName.trim()) {
      Alert.alert("Validation", "Task name is required");
      return;
    }

    if (!projectId) {
      Alert.alert("Validation", "Please select a project");
      return;
    }

    if (
      deadline.trim() &&
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline.trim())
    ) {
      Alert.alert(
        "Validation",
        "Deadline format must be YYYY-MM-DD"
      );
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/tasks/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          project_id: projectId,
          task_name: taskName.trim(),
          description,
          status,
          deadline: deadline.trim() || null,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        Alert.alert(
          "Failed",
          result.message || "Failed to create task"
        );
        return;
      }

      Alert.alert("Success", "Task created successfully");

      setTaskName("");
      setDescription("");
      setDeadline("");
      setProjectId(null);
      setStatus("Pending");

      router.replace("/tasks/list");
    } catch (error) {
      console.error("Create task error:", error);
      Alert.alert("Error", "Failed to connect to API");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell title="Add Task" subtitle="Create a new task">
      <SectionCard title="Task Information">
        <View style={styles.container}>
          <Text style={styles.label}>Task Name</Text>

          <TextInput
            style={styles.input}
            value={taskName}
            onChangeText={setTaskName}
            placeholder="Enter task name"
          />

          <Text style={styles.label}>Description</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter task description"
            multiline
          />

          <Text style={styles.label}>Project</Text>

          {projects.length === 0 && (
            <Text style={styles.empty}>
              No projects available. Create a project first.
            </Text>
          )}

          <FlatList
            data={projects}
            keyExtractor={(item) => String(item.project_id)}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.project,
                  projectId === item.project_id &&
                    styles.selectedProject,
                ]}
                onPress={() => setProjectId(item.project_id)}
              >
                <Text
                  style={[
                    styles.projectText,
                    projectId === item.project_id &&
                      styles.selectedText,
                  ]}
                >
                  {item.project_name}
                </Text>

                {projectId === item.project_id && (
                  <Text style={styles.selectedText}>
                    Selected
                  </Text>
                )}
              </TouchableOpacity>
            )}
          />

          <Text style={styles.label}>Status</Text>

          <View style={styles.statusContainer}>
            {["Pending", "In Progress", "Completed"].map(
              (item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.statusButton,
                    status === item && styles.statusSelected,
                  ]}
                  onPress={() => setStatus(item)}
                >
                  <Text
                    style={[
                      styles.statusText,
                      status === item && styles.statusSelectedText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          <Text style={styles.label}>Deadline</Text>

          <TextInput
            style={styles.input}
            value={deadline}
            onChangeText={setDeadline}
            placeholder="YYYY-MM-DD (Example: 2026-12-15)"
          />

          <TouchableOpacity
            style={[
              styles.primary,
              saving && styles.disabled,
            ]}
            onPress={createTask}
            disabled={saving}
          >
            <Text style={styles.buttonText}>
              {saving ? "Saving..." : "Create Task"}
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
  container: {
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
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  project: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },
  selectedProject: {
    borderColor: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  projectText: {
    color: "#111827",
    fontWeight: "500",
  },
  selectedText: {
    color: "#2563EB",
    fontWeight: "bold",
    marginTop: 5,
  },
  empty: {
    color: "#DC2626",
    marginBottom: 15,
  },
  statusContainer: {
    gap: 8,
    marginBottom: 15,
  },
  statusButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  statusSelected: {
    borderColor: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  statusText: {
    color: "#374151",
  },
  statusSelectedText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  primary: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabled: {
    backgroundColor: "#9CA3AF",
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