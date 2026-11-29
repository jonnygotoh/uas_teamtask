
import React, { useEffect, useState } from "react";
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
import { router, useLocalSearchParams } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

const USER_ID = 1;

export default function UpdateGroupScreen() {
  const params = useLocalSearchParams();
  const groupId = Number(params.group_id);

  const [groupName, setGroupName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const notify = (message: string) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert("Information", message);
    }
  };

  useEffect(() => {
    if (!groupId || !Number.isFinite(groupId)) {
      notify("Invalid Group ID.");
      router.replace("/groups/list");
      return;
    }

    loadGroup();
  }, [groupId]);

  const loadGroup = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        `/api/groups/detail?group_id=${groupId}`
      );

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to load group.");
      }

      const group = data.group;

      if (!group) {
        throw new Error("Group not found.");
      }

      setGroupName(group.group_name ?? "");
      setProjectId(String(group.project_id ?? ""));
    } catch (error: any) {
      notify(error.message || "Failed to load group.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!groupName.trim()) {
      notify("Group name cannot be empty.");
      return;
    }

    if (!projectId.trim() || !Number.isInteger(Number(projectId))) {
      notify("Please enter a valid Project ID.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/groups/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_id: groupId,
          group_name: groupName.trim(),
          project_id: Number(projectId),
          created_by: USER_ID,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to update group.");
      }

      if (Platform.OS === "web") {
        window.alert("Group updated successfully!");
        router.replace("/groups/list");
      } else {
        Alert.alert("Success", "Group updated successfully.", [
          {
            text: "OK",
            onPress: () => router.replace("/groups/list"),
          },
        ]);
      }
    } catch (error: any) {
      notify(error.message || "Failed to update group.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AppShell title="Update Group" subtitle="Edit group information">
        <SectionCard title="Loading">
          <ActivityIndicator size="large" />
        </SectionCard>
      </AppShell>
    );
  }

  return (
    <AppShell title="Update Group" subtitle="Edit group information">
      <SectionCard title="Group Information">
        <View style={styles.form}>
          <Text style={styles.label}>Group ID</Text>

          <TextInput
            style={[styles.input, styles.readonly]}
            value={String(groupId)}
            editable={false}
          />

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
            placeholder="Enter Project ID"
          />

          <TouchableOpacity
            style={[styles.button, saving && styles.disabled]}
            onPress={handleUpdate}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Save Changes</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace("/groups/list")}
          >
            <Text style={styles.backText}>Cancel</Text>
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
  readonly: {
    backgroundColor: "#f1f5f9",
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
