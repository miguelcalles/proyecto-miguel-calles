import AsyncStorage from "@react-native-async-storage/async-storage";

export const BASE_URL = "http://10.0.2.2:8080"; // cambia si hace falta

export async function getAuthHeader() {
  const token = await AsyncStorage.getItem("basicAuth");
  if (!token) return {};
  return { Authorization: token };
}

export async function loginBasic(username, password) {
  const basic = "Basic " + btoa(`${username}:${password}`);
  // probamos con una request sencilla
  const res = await fetch(`${BASE_URL}/api/vf/revision`, {
    headers: { Authorization: basic },
  });

  if (!res.ok) throw new Error("Credenciales inválidas");
  await AsyncStorage.setItem("basicAuth", basic);
}

export async function apiGet(path) {
  const headers = await getAuthHeader();
  const res = await fetch(`${BASE_URL}${path}`, { headers });
  if (!res.ok) throw new Error("Error GET " + path);
  return res.json();
}

export async function apiPost(path, body) {
  const headers = await getAuthHeader();
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Error POST " + path);
  return res.json();
}
