import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../../api/client";
import { API } from "../../config/api";

export function ApiTestScreen() {
  const [msg, setMsg] = useState("Probando conexión...");
  const [err, setErr] = useState("");

  const test = async () => {
    try {
      setErr("");
      setMsg("Conectando...");
      const h = await api.health();
      setMsg(`✅ OK: ${h.name}\nURL: ${API.BASE_URL}`);
    } catch (e) {
      setErr(e.message);
      setMsg(`❌ Falló conexión\nURL: ${API.BASE_URL}`);
    }
  };

  useEffect(() => {
    test();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={["#4B6BFF", "#00D1FF"]} style={styles.container}>
        <Text style={styles.title}>API Test 🧪</Text>
        <View style={styles.card}>
          <Text style={styles.text}>{msg}</Text>
          {!!err && <Text style={styles.err}>Error: {err}</Text>}
        </View>

        <Pressable onPress={test} style={styles.btn}>
          <Text style={styles.btnText}>Reintentar 🔄</Text>
        </Pressable>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 34, fontWeight: "900", color: "#fff", marginBottom: 12 },
  card: { width: "100%", borderRadius: 20, padding: 16, backgroundColor: "rgba(255,255,255,0.85)" },
  text: { fontSize: 15, fontWeight: "900", color: "#1d2b36" },
  err: { marginTop: 8, fontSize: 13, fontWeight: "900", color: "#B00020" },
  btn: { marginTop: 14, backgroundColor: "rgba(255,255,255,0.25)", paddingHorizontal: 18, paddingVertical: 12, borderRadius: 16 },
  btnText: { color: "#fff", fontWeight: "900" },
});
