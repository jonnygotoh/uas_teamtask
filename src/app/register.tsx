
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { apiRequest } from "../lib/api";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    console.log("REGISTER BUTTON CLICKED");

    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Error", "All fields are required.");
      console.log("REGISTER VALIDATION FAILED");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Error",
        "Password must be at least 8 characters."
      );
      console.log("PASSWORD TOO SHORT");
      return;
    }

    try {
      setLoading(true);

      console.log("SENDING REQUEST TO API...");

      const result = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      console.log("REGISTER API RESPONSE:", result);

      if (result.success === true) {
        console.log("REGISTER SUCCESS");

        setName("");
        setEmail("");
        setPassword("");

        Alert.alert(
          "Account Created!",
          "Your account has been successfully created. Please login.",
          [
            {
              text: "OK",
              onPress: () => router.replace("/"),
            },
          ],
          { cancelable: false }
        );
      } else {
        console.log("REGISTER FAILED:", result.message);

        Alert.alert(
          "Registration Failed",
          result.message || "Registration unsuccessful."
        );
      }
    } catch (error: any) {
      console.error("REGISTER REQUEST ERROR:", error);

      Alert.alert(
        "Registration Failed",
        error.message || "Unable to connect to server."
      );
    } finally {
      setLoading(false);
      console.log("REGISTER PROCESS FINISHED");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TeamTask</Text>

      <Text style={styles.subtitle}>
        Create your account
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.disabledButton,
        ]}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Creating Account..." : "Register"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/")}
      >
        <Text style={styles.link}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 25,
  },

  title: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  link: {
    color: "#60a5fa",
    textAlign: "center",
    marginTop: 20,
  },
});
