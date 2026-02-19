import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { loginBasic } from "../src/api/api";

export default function Login() {
  const router = useRouter();
  const [user, setUser] = useState("user");
  const [pass, setPass] = useState("password");
  const [msg, setMsg] = useState("");

  async function onLogin() {
    try {
      setMsg("Conectando...");
      await loginBasic(user, pass);
      router.replace("/vf");
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Quiz proyecto Miguel</Text>

      <TextInput
        value={user}
        onChangeText={setUser}
        placeholder="Usuario"
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        value={pass}
        onChangeText={setPass}
        placeholder="Contraseña"
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <Button title="Entrar" onPress={onLogin} />
      {msg ? <Text>{msg}</Text> : null}
    </View>
  );
}
