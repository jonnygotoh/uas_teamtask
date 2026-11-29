
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

type Project = {
  project_id: number;
  project_name: string;
};

export default function AddDiscussionScreen() {
  const user_id = 1;

  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadProjects() {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/projects/list?user_id=${user_id}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load projects");
      }

      setProjects(result.data || []);
    } catch (error: any) {
      console.error("Load Project Error:", error);
      window.alert(error.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  async function createDiscussion() {
    if (!projectId) {
      window.alert("Please select a project");
      return;
    }

    if (!message.trim()) {
      window.alert("Message is required");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/discussions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          project_id: projectId,
          message: message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create discussion");
      }

      window.alert("Discussion created successfully");

      setMessage("");
      setProjectId(null);
    } catch (error: any) {
      console.error("Create Discussion Error:", error);
      window.alert(error.message || "Failed to create discussion");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell
      title="Create Discussion"
      subtitle="Send a message to a project"
    >
      <SectionCard title="New Discussion Message">
        <ScrollView>
          <View style={styles.container}>
            <Text style={styles.label}>Select Project</Text>

            <TouchableOpacity
              style={styles.refresh}
              onPress={loadProjects}
              disabled={loading}
            >
              <Text style={styles.refreshText}>
                {loading ? "Loading..." : "Refresh Projects"}
              </Text>
            </TouchableOpacity>

            {projects.length === 0 && !loading && (
              <Text style={styles.empty}>
                No projects available
              </Text>
            )}

            {projects.map((project) => (
              <TouchableOpacity
                key={project.project_id}
                style={[
                  styles.project,
                  projectId === project.project_id &&
                    styles.projectSelected,
                ]}
                onPress={() => setProjectId(project.project_id)}
              >
                <Text
                  style={[
                    styles.projectText,
                    projectId === project.project_id &&
                      styles.selectedText,
                  ]}
                >
                  {project.project_name}
                </Text>

                {projectId === project.project_id && (
                  <Text style={styles.selectedText}>Selected</Text>
                )}
              </TouchableOpacity>
            ))}

            <Text style={styles.label}>Message</Text>

            <TextInput
              style={styles.input}
              value={message}
              onChangeText={setMessage}
              placeholder="Write your discussion message..."
              multiline
            />

            <TouchableOpacity
              style={[styles.submit, saving && styles.disabled]}
              onPress={createDiscussion}
              disabled={saving}
            >
              <Text style={styles.submitText}>
                {saving ? "Sending..." : "Create Discussion"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    color: "#111827",
    marginBottom: 10,
    marginTop: 15,
  },
  empty: {
    color: "#9CA3AF",
    padding: 15,
  },
  refresh: {
    backgroundColor: "#059669",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  refreshText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  project: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },
  projectSelected: {
    backgroundColor: "#DBEAFE",
    borderColor: "#2563EB",
  },
  projectText: {
    color: "#111827",
  },
  selectedText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    minHeight: 150,
    textAlignVertical: "top",
    backgroundColor: "#F9FAFB",
    marginBottom: 20,
  },
  submit: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  disabled: {
    opacity: 0.5,
  },
});
