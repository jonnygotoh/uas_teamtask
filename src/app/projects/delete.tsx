
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

type Project = {
  project_id: number;
  project_name: string;
  description: string | null;
};

export default function DeleteProjectScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const user_id = 1;

  async function loadProjects() {
    try {
      setLoading(true);

      const response = await fetch("/api/projects/list?user_id=1");
      const result = await response.json();

      if (result.success) {
        setProjects(result.data || []);
      } else {
        window.alert(result.message || "Failed to load projects");
      }
    } catch (error) {
      console.error("Load projects error:", error);
      window.alert("Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  async function deleteProject(projectId: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(projectId);

      const response = await fetch("/api/projects/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          project_id: projectId,
        }),
      });

      const result = await response.json();

      console.log("Delete API Response:", result);

      if (!response.ok || !result.success) {
        window.alert(result.message || "Failed to delete project");
        return;
      }

      window.alert("Project deleted successfully");

      await loadProjects();
    } catch (error) {
      console.error("Delete error:", error);
      window.alert("Failed to delete project");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <AppShell
      title="Delete Project"
      subtitle="Remove an existing project"
    >
      <SectionCard title="Select Project">
        {loading && (
          <Text style={styles.info}>
            Loading projects...
          </Text>
        )}

        <FlatList
          data={projects}
          keyExtractor={(item) => String(item.project_id)}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {loading
                ? "Loading..."
                : "No projects available"}
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.infoContainer}>
                <Text style={styles.name}>
                  {item.project_name}
                </Text>

                <Text style={styles.description}>
                  {item.description || "No description"}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.deleteButton,
                  deletingId !== null && styles.disabledButton,
                ]}
                disabled={deletingId !== null}
                onPress={() =>
                  deleteProject(item.project_id)
                }
              >
                <Text style={styles.buttonText}>
                  {deletingId === item.project_id
                    ? "Deleting..."
                    : "Delete"}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  info: {
    color: "#6B7280",
    marginBottom: 10,
  },

  empty: {
    padding: 25,
    textAlign: "center",
    color: "#9CA3AF",
  },

  card: {
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    marginBottom: 15,
  },

  infoContainer: {
    marginBottom: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },

  description: {
    color: "#6B7280",
    marginTop: 8,
  },

  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  disabledButton: {
    backgroundColor: "#9CA3AF",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
