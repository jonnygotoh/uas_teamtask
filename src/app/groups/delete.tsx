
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

export default function DeleteGroupScreen() {
  const [groupId, setGroupId] = useState("");
  const [loading, setLoading] = useState(false);

  const deleteGroup = () => {
    if (!groupId.trim()) {
      Alert.alert("Validation", "Enter a Group ID.");
      return;
    }

    Alert.alert(
      "Confirm Delete",
      "Delete this group? Tasks associated with this group may be affected.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: executeDelete,
        },
      ]
    );
  };

  const executeDelete = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/groups/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_id: Number(groupId),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to delete group");
      }

      Alert.alert("Success", "Group deleted successfully!");
      setGroupId("");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to delete group");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title="Delete Group"
      subtitle="Remove an existing group"
    >
      <SectionCard title="Delete Group">
        <View style={styles.container}>
          <Text style={styles.label}>Group ID</Text>

          <TextInput
            style={styles.input}
            value={groupId}
            onChangeText={setGroupId}
            keyboardType="numeric"
            placeholder="Enter Group ID"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={deleteGroup}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Deleting..." : "Delete Group"}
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
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
