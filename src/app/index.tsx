
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { apiRequest } from "../lib/api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      if (result.success) {
        router.replace("/dashboard" as any);
      } else {
        setError(result.message || "Login gagal.");
      }
    } catch (err: any) {
      setError(
        err.message || "Tidak dapat terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>T</Text>
          </View>

          <Text style={styles.brand}>
            TeamTask
          </Text>

          <Text style={styles.subtitle}>
            Team Project Management
          </Text>

          <Text style={styles.heading}>
            Welcome Back!
          </Text>

          <Text style={styles.description}>
            Sign in to continue to your workspace.
          </Text>

          <Text style={styles.label}>
            Email Address
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>
            Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {error !== "" && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>
                Sign In
              </Text>
            )}
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Don't have an account?{" "}
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.push("/register" as any)
              }
            >
              <Text style={styles.registerLink}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.footer}>
          TeamTask © 2026
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    backgroundColor: "#F5F7FB",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    minHeight: 700,
  },
  card: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    padding: 35,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  logo: {
    width: 55,
    height: 55,
    backgroundColor: "#2563EB",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 15,
  },
  logoText: {
    fontSize: 30,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  brand: {
    textAlign: "center",
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563EB",
  },
  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 5,
    marginBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  description: {
    color: "#6B7280",
    fontSize: 14,
    marginBottom: 25,
  },
  label: {
    fontWeight: "600",
    fontSize: 14,
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  errorBox: {
    marginTop: 15,
    padding: 12,
    backgroundColor: "#FEE2E2",
    borderRadius: 10,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 13,
  },
  loginButton: {
    backgroundColor: "#2563EB",
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 25,
  },
  registerText: {
    fontSize: 13,
    color: "#6B7280",
  },
  registerLink: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 13,
  },
  footer: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 25,
  },
});
