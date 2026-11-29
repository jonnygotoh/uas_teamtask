
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function UpdateGroupScreen() {
  const [groupId, setGroupId] = useState("");
  const [groupName, setGroupName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [loading, setLoading] = useState(false);

  const updateGroup = async () => {
    if (!groupId.trim() || !groupName.trim() || !projectId.trim()) {
      Alert.alert("Validation", "Fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/groups/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_id: Number(groupId),
          group_name: groupName.trim(),
          project_id: Number(projectId),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to update group");
      }

      Alert.alert("Success", "Group updated successfully!");

      setGroupId("");
      setGroupName("");
      setProjectId("");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to update group");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title="Update Group"
      subtitle="Edit your group information"
    >
      <SectionCard title="Group Information">
        <View style={styles.container}>
          <Text style={styles.label}>Group ID</Text>
          <TextInput
            style={styles.input}
            value={groupId}
            onChangeText={setGroupId}
            keyboardType="numeric"
            placeholder="Enter Group ID"
          />

          <Text style={styles.label}>New Group Name</Text>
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
            style={styles.button}
            onPress={updateGroup}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Updating..." : "Update Group"}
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
  label: {
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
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
  button: {
    backgroundColor: "#F59E0B",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
