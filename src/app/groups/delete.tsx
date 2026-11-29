
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

type Group = {
  group_id: number;
  group_name: string;
  project_id: number;
};

export default function DeleteGroupScreen() {
  const params = useLocalSearchParams();
  const groupId = Number(params.group_id);

  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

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

      setGroup(data.group);
    } catch (error: any) {
      notify(error.message || "Failed to load group.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!group) return;

    setDeleting(true);

    try {
      const response = await fetch("/api/groups/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          group_id: group.group_id,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to delete group.");
      }

      if (Platform.OS === "web") {
        window.alert("Group deleted successfully!");
        router.replace("/groups/list");
      } else {
        Alert.alert("Success", "Group deleted successfully.", [
          {
            text: "OK",
            onPress: () => router.replace("/groups/list"),
          },
        ]);
      }
    } catch (error: any) {
      notify(error.message || "Failed to delete group.");
    } finally {
      setDeleting(false);
    }
  };

  const confirmDelete = () => {
    if (!group) return;

    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        `Are you sure you want to delete "${group.group_name}"?`
      );

      if (confirmed) {
        handleDelete();
      }

      return;
    }

    Alert.alert(
      "Confirm Delete",
      `Are you sure you want to delete "${group.group_name}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: handleDelete,
        },
      ]
    );
  };

  if (loading) {
    return (
      <AppShell title="Delete Group" subtitle="Delete a group">
        <SectionCard title="Loading">
          <ActivityIndicator size="large" />
        </SectionCard>
      </AppShell>
    );
  }

  return (
    <AppShell title="Delete Group" subtitle="Delete a group">
      <SectionCard title="Group Information">
        {!group ? (
          <Text style={styles.error}>Group not found.</Text>
        ) : (
          <View style={styles.container}>
            <Text style={styles.groupName}>{group.group_name}</Text>

            <Text style={styles.info}>
              Group ID: {group.group_id}
            </Text>

            <Text style={styles.info}>
              Project ID: {group.project_id}
            </Text>

            <View style={styles.warning}>
              <Text style={styles.warningText}>
                Deleting this group will remove the group itself.
                Tasks associated with the group may be preserved
                depending on your API delete implementation.
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.deleteButton, deleting && styles.disabled]}
              onPress={confirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.buttonText}>Delete Group</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => router.replace("/groups/list")}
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
  container: {
    gap: 12,
  },
  groupName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
  },
  info: {
    color: "#64748b",
  },
  warning: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  warningText: {
    color: "#991b1b",
    lineHeight: 22,
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 12,
    alignItems: "center",
  },
  cancelText: {
    color: "#475569",
    fontWeight: "600",
  },
  error: {
    color: "#dc2626",
  },
});
