import AsyncStorage from "@react-native-async-storage/async-storage";

export const BASE_URL = "http://10.0.2.2:8080";

function base64(str) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let output = "";
  let i = 0;

  while (i < str.length) {
    const chr1 = str.charCodeAt(i++);
    const chr2 = str.charCodeAt(i++);
    const chr3 = str.charCodeAt(i++);

    const enc1 = chr1 >> 2;
    const enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
    const enc3 = isNaN(chr2) ? 64 : ((chr2 & 15) << 2) | (chr3 >> 6);
    const enc4 = isNaN(chr3) ? 64 : (chr3 & 63);

    output +=
      chars.charAt(enc1) +
      chars.charAt(enc2) +
      chars.charAt(enc3) +
      chars.charAt(enc4);
  }
  return output;
}

export async function getAuthHeader() {
  const token = await AsyncStorage.getItem("basicAuth");
  return token ? { Authorization: token } : {};
}

export async function loginBasic(username, password) {
  const basic = "Basic " + base64(`${username}:${password}`);

  const res = await fetch(`${BASE_URL}/api/vf/revision`, {
    headers: { Authorization: basic },
  });

  if (!res.ok) throw new Error("Credenciales inválidas o backend no accesible");

  await AsyncStorage.setItem("basicAuth", basic);
}

export async function apiGet(path) {
  const headers = await getAuthHeader();
  const res = await fetch(`${BASE_URL}${path}`, { headers });
  if (!res.ok) throw new Error(`Error GET ${path}`);
  return res.json();
}

export async function apiPost(path, body) {
  const headers = await getAuthHeader();
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Error POST ${path}`);
  return res.json();
}
