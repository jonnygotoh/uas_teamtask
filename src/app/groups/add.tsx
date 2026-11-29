
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function AddGroupScreen() {
  const router = useRouter();

  const [groupName, setGroupName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [createdBy, setCreatedBy] = useState("1");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await fetch("/api/projects/list");
      const data = await response.json();

      if (response.ok && data.success !== false) {
        setProjects(data.projects || data.data || []);
      }
    } catch (error) {
      console.log("Project loading error:", error);
    }
  };

  const createGroup = async () => {
    if (!groupName.trim() || !projectId || !createdBy.trim()) {
      Alert.alert("Validation", "Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/groups/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_name: groupName.trim(),
          project_id: Number(projectId),
          created_by: Number(createdBy),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to create group");
      }

      Alert.alert("Success", "Group created successfully!");

      setGroupName("");
      setProjectId("");

      router.replace("/groups/list");
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Failed to create group"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title="Create Group"
      subtitle="Create a group connected to a project"
    >
      <SectionCard title="Group Information">
        <ScrollView>
          <View style={styles.container}>
            <Text style={styles.label}>Group Name</Text>

            <TextInput
              style={styles.input}
              value={groupName}
              onChangeText={setGroupName}
              placeholder="Enter group name"
            />

            <Text style={styles.label}>Project ID</Text>

            <TextInput
              style={styles.input}
              value={projectId}
              onChangeText={setProjectId}
              keyboardType="numeric"
              placeholder="Enter existing project ID"
            />

            <Text style={styles.label}>Created By (User ID)</Text>

            <TextInput
              style={styles.input}
              value={createdBy}
              onChangeText={setCreatedBy}
              keyboardType="numeric"
              placeholder="User ID"
            />

            {projects.length > 0 && (
              <View style={styles.projectBox}>
                <Text style={styles.projectTitle}>
                  Existing Projects
                </Text>

                {projects.map((project) => (
                  <TouchableOpacity
                    key={project.project_id}
                    style={styles.projectItem}
                    onPress={() =>
                      setProjectId(String(project.project_id))
                    }
                  >
                    <Text style={styles.projectName}>
                      {project.project_name}
                    </Text>

                    <Text style={styles.projectId}>
                      Project ID: {project.project_id}
                    </Text>

                    {project.description ? (
                      <Text style={styles.projectDescription}>
                        {project.description}
                      </Text>
                    ) : null}
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <TouchableOpacity
              style={styles.button}
              onPress={createGroup}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Creating..." : "Create Group"}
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
    color: "#374151",
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#FFFFFF",
    color: "#111827",
  },
  projectBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
    marginBottom: 15,
  },
  projectTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 10,
    color: "#111827",
  },
  projectItem: {
    padding: 12,
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    marginBottom: 10,
  },
  projectName: {
    fontWeight: "bold",
    color: "#2563EB",
  },
  projectId: {
    color: "#6B7280",
    marginTop: 4,
  },
  projectDescription: {
    color: "#6B7280",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
