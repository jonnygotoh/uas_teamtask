
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router, usePathname } from "expo-router";

const menuItems = [
  { label: "Dashboard", route: "/dashboard", symbol: "⌂" },
  { label: "Projects", route: "/projects", symbol: "▣" },
  { label: "Groups", route: "/groups", symbol: "♧" },
  { label: "Tasks", route: "/tasks", symbol: "☑" },
  { label: "Progress", route: "/progress", symbol: "▥" },
  { label: "Discussion", route: "/discussions", symbol: "☰" },
];

const bottomItems = [
  { label: "Profile", route: "/profile", symbol: "◉" },
  { label: "Settings", route: "/settings", symbol: "⚙" },
];

export default function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  const pathname = usePathname();

  function renderMenuItem(item: any) {
    const active = pathname === item.route;

    return (
      <TouchableOpacity
        key={item.route}
        style={[styles.menuItem, active && styles.activeMenu]}
        onPress={() => router.push(item.route as any)}
      >
        <Text
          style={[
            styles.menuSymbol,
            active && styles.activeText,
          ]}
        >
          {item.symbol}
        </Text>

        <Text
          style={[
            styles.menuLabel,
            active && styles.activeText,
          ]}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.sidebar}>
        <View style={styles.brand}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>T</Text>
          </View>

          <View>
            <Text style={styles.brandName}>TeamTask</Text>
            <Text style={styles.brandSubtitle}>
              Workspace
            </Text>
          </View>
        </View>

        <ScrollView
          style={styles.menuScroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionLabel}>
            WORKSPACE
          </Text>

          {menuItems.map(renderMenuItem)}

          <Text style={[styles.sectionLabel, { marginTop: 24 }]}>
            ACCOUNT
          </Text>

          {bottomItems.map(renderMenuItem)}

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.replace("/")}
          >
            <Text style={styles.menuSymbol}>⇥</Text>
            <Text style={[styles.menuLabel, styles.logoutText]}>
              Logout
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>TeamTask User</Text>
            <Text style={styles.userRole}>Workspace Member</Text>
          </View>
        </View>
      </View>

      <View style={styles.main}>
        <View style={styles.topbar}>
          <View style={{ flex: 1 }}>
            <Text style={styles.pageTitle}>{title}</Text>

            {subtitle ? (
              <Text style={styles.pageSubtitle}>
                {subtitle}
              </Text>
            ) : null}
          </View>

          <View style={styles.topbarRight}>
            <View style={styles.notification}>
              <Text style={styles.notificationText}>♧</Text>
            </View>

            <View style={styles.topAvatar}>
              <Text style={styles.topAvatarText}>U</Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.contentScroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F5F7FB",
    minHeight: "100%",
  },
  sidebar: {
    width: 250,
    backgroundColor: "#FFFFFF",
    borderRightWidth: 1,
    borderRightColor: "#E5E7EB",
    paddingTop: 25,
    paddingHorizontal: 16,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 8,
    marginBottom: 32,
  },
  logoBox: {
    width: 42,
    height: 42,
    backgroundColor: "#2563EB",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  brandName: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#111827",
  },
  brandSubtitle: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 3,
  },
  menuScroll: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#9CA3AF",
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 5,
    gap: 14,
  },
  activeMenu: {
    backgroundColor: "#EFF6FF",
  },
  menuSymbol: {
    fontSize: 20,
    color: "#6B7280",
    width: 25,
    textAlign: "center",
  },
  menuLabel: {
    fontSize: 14,
    color: "#4B5563",
    fontWeight: "500",
  },
  activeText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  logoutText: {
    color: "#DC2626",
  },
  userCard: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  userName: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#111827",
  },
  userRole: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 4,
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
  topbar: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingHorizontal: 30,
    paddingVertical: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  pageSubtitle: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 5,
  },
  topbarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  notification: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  notificationText: {
    fontSize: 18,
    color: "#6B7280",
  },
  topAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },
  topAvatarText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  contentScroll: {
    flex: 1,
  },
  content: {
    padding: 30,
    paddingBottom: 50,
  },
});
