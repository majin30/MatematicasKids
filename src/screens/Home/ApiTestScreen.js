import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";
import { api, BASE_URL } from "../../api/client";

export function ApiTestScreen() {
  const { theme } = useTheme();
  const [status, setStatus] = useState("Probando...");
  const [details, setDetails] = useState("");

  const test = async () => {
    try {
      setStatus("Probando...");
      setDetails(`BASE_URL: ${BASE_URL}\nGET ${BASE_URL}/health`);

      const ok = await api.health();
      setStatus(ok ? "✅ API OK" : "❌ API falló");
      setDetails((prev) => `${prev}\n\nRespuesta: ${ok ? "ok:true" : "ok:false"}`);
    } catch (e) {
      setStatus("❌ Error");
      setDetails((prev) => `${prev}\n\nERROR: ${e?.message || "desconocido"}`);
    }
  };

  useEffect(() => {
    test();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.container}>
        <Text style={[styles.title, { color: theme.textOnBg }]}>Probar API 🧪</Text>

        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={styles.status}>{status}</Text>
          <Text style={styles.details}>{details}</Text>

          <Pressable onPress={test} style={styles.btn}>
            <Text style={styles.btnText}>Probar de nuevo</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 34, fontWeight: "900", textAlign: "center", marginTop: 8 },
  card: { marginTop: 16, borderRadius: 22, padding: 16, elevation: 5 },
  status: { fontSize: 18, fontWeight: "900", color: "#1d2b36" },
  details: { marginTop: 10, fontSize: 12, fontWeight: "800", opacity: 0.8 },
  btn: {
    marginTop: 14,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.08)",
  },
  btnText: { fontSize: 13, fontWeight: "900", color: "#1d2b36" },
});
