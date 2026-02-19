import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import { apiGet } from "../src/api/api";

export default function Revision() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);

  async function cargar() {
    const data = await apiGet("/api/vf/revision");
    setItems(Array.isArray(data) ? data : []);
  }

  useEffect(() => {
    cargar();
  }, []);

  return (
    <View style={{ padding: 20, flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        Revisión VF
      </Text>

      <ScrollView style={{ marginTop: 10 }}>
        {items.map((it, idx) => (
          <View
            key={it.id || idx}
            style={{
              padding: 10,
              borderWidth: 1,
              borderRadius: 8,
              marginBottom: 10,
            }}
          >
            <Text>PreguntaId: {it.preguntaId}</Text>
            <Text>Correcta: {it.esCorrecta ? "Sí" : "No"}</Text>
            <Text>Fecha: {String(it.fecha)}</Text>
          </View>
        ))}

        {items.length === 0 && (
          <Text>No hay intentos todavía.</Text>
        )}
      </ScrollView>

      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}
