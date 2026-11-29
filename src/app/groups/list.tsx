
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

export default function GroupsListScreen() {
  const router = useRouter();
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadGroups = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/groups/list");
      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to load groups");
      }

      setGroups(data.groups || data.data || []);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to load groups");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGroups();
  }, []);

  return (
    <AppShell
      title="Group List"
      subtitle="View your project groups"
    >
      <SectionCard title="My Groups">
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.refresh}
            onPress={loadGroups}
          >
            <Text style={styles.refreshText}>
              {loading ? "Loading..." : "Refresh Groups"}
            </Text>
          </TouchableOpacity>

          <FlatList
            data={groups}
            keyExtractor={(item) => String(item.group_id)}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.empty}>
                No groups available.
              </Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() =>
                  router.push(`/groups/${item.group_id}` as any)
                }
              >
                <Text style={styles.groupName}>
                  {item.group_name}
                </Text>

                <Text style={styles.info}>
                  Group ID: {item.group_id}
                </Text>

                <Text style={styles.info}>
                  Project: {item.project_name || `Project ${item.project_id}`}
                </Text>

                {item.project_description ? (
                  <Text style={styles.description}>
                    {item.project_description}
                  </Text>
                ) : null}

                <Text style={styles.open}>
                  Open Group →
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  refresh: {
    backgroundColor: "#059669",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  refreshText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
  },
  groupName: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#059669",
  },
  info: {
    color: "#6B7280",
    marginTop: 8,
  },
  description: {
    color: "#6B7280",
    marginTop: 10,
    lineHeight: 22,
  },
  open: {
    color: "#2563EB",
    fontWeight: "bold",
    marginTop: 15,
  },
  empty: {
    textAlign: "center",
    color: "#9CA3AF",
    padding: 20,
  },
});
