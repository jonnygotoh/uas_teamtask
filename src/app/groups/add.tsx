
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

const USER_ID = 1;

export default function AddGroupScreen() {
  const [groupName, setGroupName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [loading, setLoading] = useState(false);

  const notify = (message: string) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert("Information", message);
    }
  };

  const handleCreate = async () => {
    if (!groupName.trim()) {
      notify("Please enter a group name.");
      return;
    }

    if (!projectId.trim() || !Number.isInteger(Number(projectId))) {
      notify("Please enter a valid Project ID.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/groups/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_name: groupName.trim(),
          project_id: Number(projectId),
          created_by: USER_ID,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to create group.");
      }

      setGroupName("");
      setProjectId("");

      if (Platform.OS === "web") {
        window.alert("Group created successfully!");
        router.replace("/groups/list");
      } else {
        Alert.alert("Success", "Group created successfully.", [
          {
            text: "OK",
            onPress: () => router.replace("/groups/list"),
          },
        ]);
      }
    } catch (error: any) {
      notify(error.message || "Unable to create group.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="Add Group" subtitle="Create a new group">
      <SectionCard title="Group Information">
        <View style={styles.form}>
          <Text style={styles.label}>Group Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter group name"
            value={groupName}
            onChangeText={setGroupName}
          />

          <Text style={styles.label}>Project ID</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Project ID"
            value={projectId}
            onChangeText={setProjectId}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.disabled]}
            onPress={handleCreate}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Create Group</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace("/groups")}
          >
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 12,
  },
  label: {
    fontWeight: "600",
    color: "#334155",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 12,
    borderRadius: 8,
    fontSize: 15,
    color: "#0f172a",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  backButton: {
    padding: 12,
    alignItems: "center",
  },
  backText: {
    color: "#475569",
    fontWeight: "600",
  },
});
