
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function ProjectListScreen() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadProjects() {
    try {
      setLoading(true);

      const response = await fetch("/api/projects/list?user_id=1");
      const result = await response.json();

      if (result.success) {
        setProjects(result.data || []);
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  return (
    <AppShell title="Project List" subtitle="View your projects">
      <SectionCard title="All Projects">
        <TouchableOpacity
          style={styles.refresh}
          onPress={loadProjects}
        >
          <Text style={styles.buttonText}>Refresh</Text>
        </TouchableOpacity>

        {loading && <Text style={styles.info}>Loading projects...</Text>}

        <FlatList
          data={projects}
          keyExtractor={(item) => String(item.project_id)}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {loading ? "Loading..." : "No projects found"}
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.project_name}</Text>

              <Text style={styles.description}>
                {item.description || "No description"}
              </Text>

              <Text style={styles.meta}>
                Project ID: {item.project_id}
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
    color: "#6B7280",
  },
  meta: {
    marginTop: 10,
    color: "#9CA3AF",
    fontSize: 12,
  },
});
