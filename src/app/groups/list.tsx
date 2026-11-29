
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

type Group = {
  group_id: number;
  group_name: string;
  project_id: number;
  project_name?: string;
  created_by?: number;
  task_count?: number;
};

export default function GroupsListScreen() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchGroups = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/groups/list");
      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to load groups.");
      }

      const result = data.groups ?? data.data ?? [];
      setGroups(Array.isArray(result) ? result : []);
    } catch (err: any) {
      setError(err.message || "Failed to load groups.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchGroups();
    }, [])
  );

  return (
    <AppShell title="Groups List" subtitle="View and manage your groups">
      <SectionCard title="Group List">
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/groups/add")}
          >
            <Text style={styles.buttonText}>+ Add Group</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchGroups}
          >
            <Text style={styles.buttonText}>Refresh</Text>
          </TouchableOpacity>

          {loading ? (
            <ActivityIndicator size="large" style={styles.loader} />
          ) : error ? (
            <Text style={styles.error}>{error}</Text>
          ) : groups.length === 0 ? (
            <Text style={styles.empty}>No groups found.</Text>
          ) : (
            groups.map((group) => (
              <View key={group.group_id} style={styles.card}>
                <Text style={styles.groupName}>{group.group_name}</Text>

                <Text style={styles.info}>
                  Group ID: {group.group_id}
                </Text>

                <Text style={styles.info}>
                  Project: {group.project_name || group.project_id}
                </Text>

                <Text style={styles.info}>
                  Tasks: {group.task_count ?? 0}
                </Text>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.updateButton}
                    onPress={() =>
                      router.push(
                        `/groups/update?group_id=${group.group_id}`
                      )
                    }
                  >
                    <Text style={styles.buttonText}>Update</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() =>
                      router.push(
                        `/groups/delete?group_id=${group.group_id}`
                      )
                    }
                  >
                    <Text style={styles.buttonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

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
  container: {
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  groupName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
  },
  info: {
    color: "#64748b",
    fontSize: 14,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  addButton: {
    backgroundColor: "#2563eb",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
  },
  refreshButton: {
    backgroundColor: "#64748b",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
  },
  updateButton: {
    flex: 1,
    backgroundColor: "#f59e0b",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#dc2626",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    color: "#64748b",
    padding: 20,
  },
  error: {
    color: "#dc2626",
    padding: 10,
  },
  loader: {
    padding: 20,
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
