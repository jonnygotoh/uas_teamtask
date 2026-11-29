
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import AppShell from "../components/AppShell";
import {
  StatCard,
  SectionCard,
  Badge,
} from "../components/UI";

const recentProjects = [
  {
    name: "TeamTask Application",
    description: "Project management application",
    members: 4,
    status: "Active",
  },
  {
    name: "Website Development",
    description: "Web development project",
    members: 3,
    status: "Active",
  },
  {
    name: "Mobile Application",
    description: "Mobile app development",
    members: 5,
    status: "Active",
  },
];

const recentTasks = [
  {
    name: "Create Login Page",
    project: "TeamTask Application",
    status: "In Progress",
    color: "#D97706",
  },
  {
    name: "Database Design",
    project: "TeamTask Application",
    status: "Completed",
    color: "#16A34A",
  },
  {
    name: "Create Dashboard UI",
    project: "TeamTask Application",
    status: "Pending",
    color: "#64748B",
  },
];

export default function DashboardScreen() {
  return (
    <AppShell
      title="Dashboard"
      subtitle="Overview of your workspace"
    >
      <View style={styles.welcomeCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.welcomeTitle}>
            Welcome to TeamTask!
          </Text>

          <Text style={styles.welcomeSubtitle}>
            Organize your projects, collaborate with your
            team and track your progress.
          </Text>
        </View>

        <View style={styles.welcomeIcon}>
          <Text style={styles.welcomeIconText}>T</Text>
        </View>
      </View>

      <View style={styles.statGrid}>
        <StatCard
          title="Total Projects"
          value="--"
          description="Projects in workspace"
          color="#2563EB"
          symbol="▣"
        />

        <StatCard
          title="Total Tasks"
          value="--"
          description="Tasks across projects"
          color="#D97706"
          symbol="☑"
        />

        <StatCard
          title="Completed Tasks"
          value="--"
          description="Successfully completed"
          color="#16A34A"
          symbol="✓"
        />

        <StatCard
          title="In Progress"
          value="--"
          description="Currently being worked on"
          color="#7C3AED"
          symbol="↻"
        />
      </View>

      <View style={styles.columns}>
        <View style={styles.leftColumn}>
          <SectionCard
            title="Recent Projects"
            action={
              <TouchableOpacity
                onPress={() => router.push("/projects" as any)}
              >
                <Text style={styles.viewAll}>View all</Text>
              </TouchableOpacity>
            }
          >
            {recentProjects.map((project, index) => (
              <View
                key={index}
                style={styles.projectRow}
              >
                <View style={styles.projectIcon}>
                  <Text style={styles.projectIconText}>
                    ▣
                  </Text>
                </View>

                <View style={styles.projectInfo}>
                  <Text style={styles.projectName}>
                    {project.name}
                  </Text>

                  <Text style={styles.projectDescription}>
                    {project.description}
                  </Text>

                  <Text style={styles.projectMembers}>
                    {project.members} members
                  </Text>
                </View>

                <Badge
                  text={project.status}
                  color="#16A34A"
                />
              </View>
            ))}
          </SectionCard>
        </View>

        <View style={styles.rightColumn}>
          <SectionCard title="Recent Tasks">
            {recentTasks.map((task, index) => (
              <View
                key={index}
                style={styles.taskRow}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.taskName}>
                    {task.name}
                  </Text>

                  <Text style={styles.taskProject}>
                    {task.project}
                  </Text>
                </View>

                <Badge
                  text={task.status}
                  color={task.color}
                />
              </View>
            ))}

            <TouchableOpacity
              style={styles.viewTasksButton}
              onPress={() => router.push("/tasks" as any)}
            >
              <Text style={styles.viewTasksText}>
                View Task Management
              </Text>
            </TouchableOpacity>
          </SectionCard>
        </View>
      </View>

      <SectionCard title="Quick Access">
        <View style={styles.quickGrid}>
          {[
            {
              title: "Projects",
              desc: "Manage projects",
              route: "/projects",
              symbol: "▣",
            },
            {
              title: "Groups",
              desc: "Organize teams",
              route: "/groups",
              symbol: "♧",
            },
            {
              title: "Tasks",
              desc: "Manage tasks",
              route: "/tasks",
              symbol: "☑",
            },
            {
              title: "Progress",
              desc: "Track development",
              route: "/progress",
              symbol: "▥",
            },
            {
              title: "Discussion",
              desc: "Team communication",
              route: "/discussions",
              symbol: "☰",
            },
            {
              title: "Profile",
              desc: "Manage your account",
              route: "/profile",
              symbol: "◉",
            },
          ].map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.quickCard}
              onPress={() => router.push(item.route as any)}
            >
              <Text style={styles.quickSymbol}>
                {item.symbol}
              </Text>

              <Text style={styles.quickTitle}>
                {item.title}
              </Text>

              <Text style={styles.quickDescription}>
                {item.desc}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SectionCard>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  welcomeCard: {
    backgroundColor: "#1D4ED8",
    borderRadius: 18,
    padding: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
    gap: 20,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#DBEAFE",
    marginTop: 12,
    maxWidth: 550,
    lineHeight: 22,
  },
  welcomeIcon: {
    width: 75,
    height: 75,
    borderRadius: 20,
    backgroundColor: "#FFFFFF22",
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeIconText: {
    color: "#FFFFFF",
    fontSize: 35,
    fontWeight: "bold",
  },
  statGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
    marginBottom: 25,
  },
  columns: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },
  leftColumn: {
    flex: 2,
    minWidth: 300,
  },
  rightColumn: {
    flex: 1,
    minWidth: 300,
  },
  projectRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    gap: 12,
  },
  projectIcon: {
    width: 42,
    height: 42,
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  projectIconText: {
    color: "#2563EB",
    fontSize: 20,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
  },
  projectDescription: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  projectMembers: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 5,
  },
  viewAll: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 13,
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  taskName: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#111827",
  },
  taskProject: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 5,
  },
  viewTasksButton: {
    backgroundColor: "#EFF6FF",
    padding: 13,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  viewTasksText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
  },
  quickCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 20,
    minWidth: 170,
    flex: 1,
  },
  quickSymbol: {
    fontSize: 25,
    color: "#2563EB",
    marginBottom: 12,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
  },
  quickDescription: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 6,
  },
});
