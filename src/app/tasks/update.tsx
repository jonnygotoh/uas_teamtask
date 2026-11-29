
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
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

type Project = {
  project_id: number;
  project_name: string;
};

const USER_ID = 1;

async function readResponse(response: Response) {
  const text = await response.text();

  let result: any;

  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(
      `API returned invalid JSON. HTTP ${response.status}. Response: ${text.substring(0, 300)}`
    );
  }

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        `API request failed with HTTP ${response.status}`
    );
  }

  return result;
}

export default function UpdateTaskScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Task | null>(null);

  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState<number | null>(null);
  const [status, setStatus] = useState("Pending");
  const [deadline, setDeadline] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadData() {
    try {
      setLoading(true);

      const [taskResponse, projectResponse] = await Promise.all([
        fetch(`/api/tasks/list?user_id=${USER_ID}`),
        fetch(`/api/projects/list?user_id=${USER_ID}`),
      ]);

      const taskResult = await readResponse(taskResponse);
      const projectResult = await readResponse(projectResponse);

      setTasks(taskResult.data || []);
      setProjects(projectResult.data || []);
    } catch (error: any) {
      console.error("Load Tasks Error:", error);
      window.alert(
        "Failed to load data:\n" + error.message
      );
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  function selectTask(item: Task) {
    setSelected(item);

    setTaskName(item.task_name || "");
    setDescription(item.description || "");
    setProjectId(Number(item.project_id));
    setStatus(item.status || "Pending");

    setDeadline(
      item.deadline
        ? String(item.deadline).substring(0, 10)
        : ""
    );
  }

  function cancelEdit() {
    setSelected(null);
    setTaskName("");
    setDescription("");
    setProjectId(null);
    setStatus("Pending");
    setDeadline("");
  }

  async function updateTask() {
    if (!selected) {
      window.alert("Please select a task first.");
      return;
    }

    if (!taskName.trim()) {
      window.alert("Task name is required.");
      return;
    }

    if (!projectId) {
      window.alert("Please select a project.");
      return;
    }

    if (
      deadline.trim() &&
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline.trim())
    ) {
      window.alert("Deadline must use YYYY-MM-DD format.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/tasks/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: USER_ID,
          task_id: selected.task_id,
          task_name: taskName.trim(),
          description: description.trim() || null,
          project_id: projectId,
          status,
          deadline: deadline.trim() || null,
        }),
      });

      const result = await readResponse(response);

      window.alert(result.message || "Task updated successfully.");

      cancelEdit();
      await loadData();
    } catch (error: any) {
      console.error("Update Task Error:", error);

      window.alert(
        "UPDATE FAILED:\n\n" +
          (error.message || "Unknown error")
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell
      title="Update Task"
      subtitle="Edit task information"
    >
      <SectionCard title="Select Task">
        <TouchableOpacity
          style={styles.refresh}
          onPress={loadData}
          disabled={loading}
        >
          <Text style={styles.refreshText}>
            {loading ? "Loading..." : "Refresh Tasks"}
          </Text>
        </TouchableOpacity>

        {!selected && (
          <FlatList
            data={tasks}
            keyExtractor={(item) => String(item.task_id)}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.empty}>
                {loading
                  ? "Loading tasks..."
                  : "No tasks available"}
              </Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.task}
                onPress={() => selectTask(item)}
              >
                <Text style={styles.taskName}>
                  {item.task_name}
                </Text>

                <Text style={styles.taskDescription}>
                  {item.description || "No description"}
                </Text>

                <Text style={styles.selectText}>
                  Project: {item.project_name}
                </Text>

                <Text style={styles.selectText}>
                  Status: {item.status}
                </Text>

                <Text style={styles.selectText}>
                  Deadline: {item.deadline || "Not set"}
                </Text>

                <Text style={styles.tapText}>
                  Tap to edit
                </Text>
              </TouchableOpacity>
            )}
          />
        )}

        {selected && (
          <View style={styles.form}>
            <Text style={styles.selectedTitle}>
              Editing: {selected.task_name}
            </Text>

            <Text style={styles.label}>Task Name</Text>

            <TextInput
              style={styles.input}
              value={taskName}
              onChangeText={setTaskName}
              placeholder="Task name"
            />

            <Text style={styles.label}>Description</Text>

            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              multiline
              placeholder="Description"
            />

            <Text style={styles.label}>Project</Text>

            {projects.map((project) => (
              <TouchableOpacity
                key={project.project_id}
                style={[
                  styles.project,
                  projectId === project.project_id &&
                    styles.selectedProject,
                ]}
                onPress={() =>
                  setProjectId(project.project_id)
                }
              >
                <Text
                  style={[
                    styles.projectText,
                    projectId === project.project_id &&
                      styles.selectedText,
                  ]}
                >
                  {project.project_name}
                </Text>

                {projectId === project.project_id && (
                  <Text style={styles.selectedText}>
                    Selected
                  </Text>
                )}
              </TouchableOpacity>
            ))}

            <Text style={styles.label}>Status</Text>

            {["Pending", "In Progress", "Completed"].map(
              (item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.statusButton,
                    status === item &&
                      styles.statusSelected,
                  ]}
                  onPress={() => setStatus(item)}
                >
                  <Text
                    style={[
                      styles.statusText,
                      status === item &&
                        styles.selectedText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )
            )}

            <Text style={styles.label}>Deadline</Text>

            <TextInput
              style={styles.input}
              value={deadline}
              onChangeText={setDeadline}
              placeholder="YYYY-MM-DD"
            />

            <TouchableOpacity
              style={[
                styles.save,
                saving && styles.disabled,
              ]}
              onPress={updateTask}
              disabled={saving}
            >
              <Text style={styles.buttonText}>
                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancel}
              onPress={cancelEdit}
              disabled={saving}
            >
              <Text style={styles.cancelText}>
                Cancel Edit
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
  task: {
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    marginBottom: 12,
  },
  taskName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
  },
  taskDescription: {
    color: "#6B7280",
    marginTop: 8,
  },
  selectText: {
    color: "#2563EB",
    marginTop: 8,
  },
  tapText: {
    color: "#059669",
    marginTop: 10,
    fontWeight: "bold",
  },
  empty: {
    padding: 25,
    textAlign: "center",
    color: "#9CA3AF",
  },
  form: {
    padding: 10,
  },
  selectedTitle: {
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 15,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 8,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  project: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },
  selectedProject: {
    backgroundColor: "#DBEAFE",
    borderColor: "#2563EB",
  },
  projectText: {
    color: "#111827",
  },
  selectedText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  statusButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    marginBottom: 8,
  },
  statusSelected: {
    backgroundColor: "#DBEAFE",
    borderColor: "#2563EB",
  },
  statusText: {
    color: "#374151",
  },
  save: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabled: {
    backgroundColor: "#9CA3AF",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancel: {
    padding: 14,
    alignItems: "center",
  },
  cancelText: {
    color: "#6B7280",
    fontWeight: "bold",
  },
});
