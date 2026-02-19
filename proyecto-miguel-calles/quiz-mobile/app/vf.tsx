import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";
import { apiGet, apiPost } from "../src/api/api";

export default function Vf() {
  const router = useRouter();
  const [pregunta, setPregunta] = useState<any>(null);
  const [msg, setMsg] = useState("");

  async function cargar() {
    setMsg("");
    const p = await apiGet("/api/vf/aleatoria");
    setPregunta(p);
  }

  useEffect(() => {
    cargar();
  }, []);

  async function responder(valor: boolean) {
    try {
      const r = await apiPost(`/api/vf/${pregunta.id}/responder`, {
        respuesta: valor,
      });
      setMsg(r.esCorrecta ? "✅ Correcto" : "❌ Incorrecto");
    } catch {
      setMsg("Error respondiendo");
    }
  }

  if (!pregunta) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        Verdadero / Falso
      </Text>

      <Text>{pregunta.enunciado}</Text>

      <Button title="Verdadero" onPress={() => responder(true)} />
      <Button title="Falso" onPress={() => responder(false)} />

      {msg ? <Text>{msg}</Text> : null}

      <Button title="Siguiente" onPress={cargar} />
      <Button title="Ver revisión" onPress={() => router.push("/revision")} />
    </View>
  );
}
