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
  project_name: string;
  status: string;
  deadline: string | null;
};

export default function DeleteTaskScreen() {
  const user_id = 1;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function loadTasks() {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/tasks/list?user_id=${user_id}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load tasks"
        );
      }

      setTasks(result.data || []);
    } catch (error: any) {
      console.error("Load tasks error:", error);
      window.alert(error.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  async function deleteTask(taskId: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task? This action cannot be undone."
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(taskId);

      const response = await fetch("/api/tasks/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id,
          task_id: taskId,
        }),
      });

      const result = await response.json();

      console.log("Delete Task Response:", result);

      if (!response.ok || !result.success) {
        window.alert(
          result.message || "Failed to delete task"
        );
        return;
      }

      window.alert("Task deleted successfully");

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => task.task_id !== taskId
        )
      );

      await loadTasks();
    } catch (error) {
      console.error("Delete task error:", error);
      window.alert("Failed to connect to API");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <AppShell title="Delete Task" subtitle="Remove an existing task">
      <SectionCard title="Select Task">
        <TouchableOpacity
          style={styles.refresh}
          onPress={loadTasks}
          disabled={loading}
        >
          <Text style={styles.refreshText}>
            {loading ? "Loading..." : "Refresh Tasks"}
          </Text>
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
              {loading ? "Loading..." : "No tasks available"}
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

              <Text style={styles.detail}>
                Project: {item.project_name}
              </Text>

              <Text style={styles.detail}>
                Status: {item.status}
              </Text>

              <Text style={styles.detail}>
                Deadline: {item.deadline || "Not set"}
              </Text>

              <TouchableOpacity
                style={[
                  styles.deleteButton,
                  deletingId !== null && styles.disabledButton,
                ]}
                disabled={deletingId !== null}
                onPress={() => deleteTask(item.task_id)}
              >
                <Text style={styles.buttonText}>
                  {deletingId === item.task_id
                    ? "Deleting..."
                    : "Delete Task"}
                </Text>
              </TouchableOpacity>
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
  refreshText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  info: {
    color: "#6B7280",
    marginBottom: 10,
  },
  empty: {
    padding: 25,
    textAlign: "center",
    color: "#9CA3AF",
  },
  card: {
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    marginBottom: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  description: {
    color: "#6B7280",
    marginTop: 8,
  },
  detail: {
    marginTop: 10,
    color: "#374151",
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  disabledButton: {
    backgroundColor: "#9CA3AF",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});