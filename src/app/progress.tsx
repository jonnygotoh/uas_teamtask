
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useFocusEffect, router } from "expo-router";
import AppShell from "../components/AppShell";
import { SectionCard } from "../components/UI";

const USER_ID = 1;

type Task = {
  task_id: number;
  task_name?: string;
  title?: string;
  description?: string;
  status: string;
  project_name?: string;
  group_name?: string;
};

export default function ProgressScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/tasks/list?user_id=${USER_ID}`
      );

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to load tasks.");
      }

      const taskData = data.tasks ?? data.data ?? [];

      setTasks(Array.isArray(taskData) ? taskData : []);
    } catch (err: any) {
      setError(err.message || "Failed to load task progress.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [])
  );

  const getStatus = (status: string) => {
    if (status?.toLowerCase() === "completed") {
      return {
        label: "Sudah",
        color: "#15803d",
        backgroundColor: "#dcfce7",
      };
    }

    return {
      label: "Belum",
      color: "#b45309",
      backgroundColor: "#fef3c7",
    };
  };

  const completedCount = tasks.filter(
    (task) => task.status?.toLowerCase() === "completed"
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <AppShell title="Progress" subtitle="Track task completion">
      <SectionCard title="Progress Overview">
        <View style={styles.container}>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Tasks</Text>
              <Text style={styles.summaryNumber}>{tasks.length}</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Sudah</Text>
              <Text style={[styles.summaryNumber, styles.completedColor]}>
                {completedCount}
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Belum</Text>
              <Text style={[styles.summaryNumber, styles.pendingColor]}>
                {pendingCount}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchTasks}
            disabled={loading}
          >
            <Text style={styles.refreshButtonText}>
              Refresh Progress
            </Text>
          </TouchableOpacity>

          {loading ? (
            <ActivityIndicator size="large" style={styles.loader} />
          ) : error ? (
            <View style={styles.messageBox}>
              <Text style={styles.errorText}>{error}</Text>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={fetchTasks}
              >
                <Text style={styles.buttonText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : tasks.length === 0 ? (
            <View style={styles.messageBox}>
              <Text style={styles.emptyText}>
                No tasks available.
              </Text>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => router.push("/tasks")}
              >
                <Text style={styles.buttonText}>Go to Tasks</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.listContainer}>
              {tasks.map((task, index) => {
                const status = getStatus(task.status);

                return (
                  <View
                    key={task.task_id ?? index}
                    style={styles.taskCard}
                  >
                    <View style={styles.taskHeader}>
                      <Text style={styles.taskName}>
                        {task.task_name || task.title || "Unnamed Task"}
                      </Text>

                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: status.backgroundColor,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            { color: status.color },
                          ]}
                        >
                          {status.label}
                        </Text>
                      </View>
                    </View>

                    {task.description ? (
                      <Text style={styles.description}>
                        {task.description}
                      </Text>
                    ) : null}

                    <View style={styles.divider} />

                    <Text style={styles.taskStatus}>
                      Status: {task.status}
                    </Text>

                    {task.project_name ? (
                      <Text style={styles.info}>
                        Project: {task.project_name}
                      </Text>
                    ) : null}

                    {task.group_name ? (
                      <Text style={styles.info}>
                        Group: {task.group_name}
                      </Text>
                    ) : null}
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  summaryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    minWidth: 100,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#f8fafc",
  },
  summaryLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
  },
  summaryNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 6,
  },
  completedColor: {
    color: "#15803d",
  },
  pendingColor: {
    color: "#b45309",
  },
  refreshButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  refreshButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  loader: {
    padding: 30,
  },
  listContainer: {
    gap: 12,
  },
  taskCard: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#ffffff",
    gap: 10,
  },
  taskHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },
  taskName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "bold",
    color: "#0f172a",
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
  },
  taskStatus: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },
  info: {
    fontSize: 13,
    color: "#64748b",
  },
  messageBox: {
    padding: 20,
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    color: "#64748b",
    textAlign: "center",
  },
  errorText: {
    color: "#dc2626",
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
