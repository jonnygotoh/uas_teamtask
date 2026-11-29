
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function AddDiscussionScreen() {
  const user_id = 1; // Temporary user ID

  const [roomName, setRoomName] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [loading, setLoading] = useState(false);

  async function createRoom() {
    if (!roomName.trim()) {
      window.alert("Room name is required");
      return;
    }

    if (
      projectId.trim() &&
      (!Number.isInteger(Number(projectId)) || Number(projectId) <= 0)
    ) {
      window.alert("Invalid Project ID");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/discussions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_name: roomName.trim(),
          description: description.trim(),
          created_by: user_id,
          project_id: projectId.trim()
            ? Number(projectId)
            : null,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        window.alert(result.message || "Failed to create room");
        return;
      }

      window.alert("Room created successfully");

      router.replace("/discussions/list");
    } catch (error) {
      console.error("Create Room:", error);
      window.alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell
      title="Create Discussion"
      subtitle="Create a discussion room for your team"
    >
      <ScrollView>
        <SectionCard title="Room Information">
          <View style={styles.container}>
            <Text style={styles.label}>Room Name *</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter room name"
              value={roomName}
              onChangeText={setRoomName}
            />

            <Text style={styles.label}>Description</Text>

            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Describe this room"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <Text style={styles.label}>Project ID (Optional)</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter project ID"
              value={projectId}
              onChangeText={setProjectId}
              keyboardType="numeric"
            />

            <Text style={styles.helper}>
              Leave Project ID empty for a general discussion room.
            </Text>

            <Pressable
              style={[styles.button, loading && styles.disabled]}
              onPress={createRoom}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Creating..." : "Create Room"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancel}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </SectionCard>
      </ScrollView>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  label: {
    fontWeight: "600",
    marginTop: 5,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#FFFFFF",
  },
  textarea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  helper: {
    fontSize: 12,
    color: "#6B7280",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancel: {
    padding: 12,
    alignItems: "center",
  },
  cancelText: {
    color: "#6B7280",
  },
});
