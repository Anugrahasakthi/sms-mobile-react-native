import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");


  const handleLogin = async () => {
  try {
    const response = await fetch(
      "http://10.80.154.165/smsMobile-api/login",
    
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();
    setMessage(data.message);

    console.log("LOGIN RESPONSE 👉", data);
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
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        SMS Mobile App – Login
      </Text>

      <TextInput
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        style={{
          width: "100%",
          height: 45,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          paddingHorizontal: 12,
          marginBottom: 15,
        }}
      />
      <TextInput
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          width: "100%",
          height: 45,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          paddingHorizontal: 12,
          marginBottom: 20,
        }}
     />
     {message !== "" && (
      <Text style={{ marginBottom: 15, color: "green" }}>
        {message}
      </Text>
      )}
     <Button title="TEST LOGIN API" onPress={handleLogin} />
    </View>
  );
}
