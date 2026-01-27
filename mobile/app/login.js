import { View, Text, TextInput, Button, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await fetch(
        "http://10.80.154.165/smsMobile-api/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();
      setMessage(data.message);

      // ✅ ROLE BASED ROUTING (same as SMS project)
      if (data.role === "admin") {
        router.replace("/admin/(tabs)");
      } else if (data.role === "student") {
        router.replace("/student/(tabs)");
      } else if (data.role === "staff") {
        router.replace("/staff/(tabs)");
      }
    } catch (error) {
      console.log("ERROR 👉", error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "pink",
        padding: 20,
      }}
    >
      <View
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 25,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "600",
            textAlign: "center",
            marginBottom: 25,
          }}
        >
          SMS Mobile App – Login
        </Text>

        <TextInput
          placeholder="Enter email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={{
            width: "100%",
            height: 45,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            paddingHorizontal: 12,
            marginBottom: 15,
          }}
        />

        <View
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            paddingHorizontal: 12,
            marginBottom: 20,
            height: 45,
          }}
        >
          <TextInput
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={{ flex: 1, height: "100%" }}
          />

          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={22}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        {message !== "" && (
          <Text style={{ textAlign: "center", color: "green" }}>
            {message}
          </Text>
        )}

        <Button title="TEST LOGIN API" onPress={handleLogin} />

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={{ textAlign: "center", marginTop: 15, color: "#2563eb" }}>
            New user? Register here
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
