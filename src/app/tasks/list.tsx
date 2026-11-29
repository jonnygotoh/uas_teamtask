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

type Task = {
  task_id: number;
  task_name: string;
  description: string | null;
  project_id: number;
  project_name: string;
  status: string;
  deadline: string | null;
};

export default function TaskListScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const user_id = 1;

  async function loadTasks() {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/tasks/list?user_id=${user_id}`
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setTasks(result.data || []);
      } else {
        console.error(result.message);
      }
    } catch (error) {
      console.error("Load tasks error:", error);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  return (
    <AppShell title="Task List" subtitle="View your tasks">
      <SectionCard title="All Tasks">
        <TouchableOpacity
          style={styles.refresh}
          onPress={loadTasks}
        >
          <Text style={styles.buttonText}>Refresh</Text>
        </TouchableOpacity>

        {loading && (
          <Text style={styles.info}>Loading tasks...</Text>
        )}

        <FlatList
          data={tasks}
          keyExtractor={(item) => String(item.task_id)}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {loading ? "Loading..." : "No tasks found"}
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>
                {item.task_name}
              </Text>

              <Text style={styles.description}>
                {item.description || "No description"}
              </Text>

              <View style={styles.detail}>
                <Text style={styles.detailLabel}>
                  Project:
                </Text>
                <Text style={styles.detailValue}>
                  {item.project_name || "Unknown project"}
                </Text>
              </View>

              <View style={styles.detail}>
                <Text style={styles.detailLabel}>
                  Status:
                </Text>
                <Text
                  style={[
                    styles.status,
                    item.status === "Completed" &&
                      styles.completed,
                    item.status === "In Progress" &&
                      styles.progress,
                    item.status === "Pending" &&
                      styles.pending,
                  ]}
                >
                  {item.status}
                </Text>
              </View>

              <Text style={styles.deadline}>
                Deadline: {item.deadline || "Not set"}
              </Text>

              <Text style={styles.meta}>
                Task ID: {item.task_id}
              </Text>
            </View>
          )}
        />
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  refresh: {
    backgroundColor: "#059669",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  info: {
    color: "#6B7280",
    marginBottom: 10,
  },
  empty: {
    padding: 30,
    textAlign: "center",
    color: "#9CA3AF",
  },
  card: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  description: {
    marginTop: 8,
    marginBottom: 12,
    color: "#6B7280",
  },
  detail: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
    alignItems: "center",
  },
  detailLabel: {
    color: "#6B7280",
    marginRight: 8,
  },
  detailValue: {
    color: "#111827",
    fontWeight: "500",
  },
  status: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: "hidden",
    fontWeight: "bold",
  },
  completed: {
    backgroundColor: "#D1FAE5",
    color: "#047857",
  },
  progress: {
    backgroundColor: "#DBEAFE",
    color: "#2563EB",
  },
  pending: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },
  deadline: {
    marginTop: 10,
    color: "#374151",
  },
  meta: {
    marginTop: 10,
    color: "#9CA3AF",
    fontSize: 12,
  },
});