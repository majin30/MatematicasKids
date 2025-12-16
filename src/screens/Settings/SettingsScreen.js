import React from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAge } from "../../context/AgeContext";
import { useProgress } from "../../context/ProgressContext";
import { useTheme } from "../../context/ThemeContext";
import { useSession } from "../../context/SessionContext";
import { api } from "../../api/client";

function Pill({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active && styles.pillActive]}>
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function SettingsScreen() {
  const { ageGroup, setAgeGroup } = useAge();
  const { theme, themeName, setTheme, themes } = useTheme();
  const { refresh } = useProgress();
  const { ensureChildId } = useSession();

  const confirmReset = () => {
    Alert.alert("Control parental", "¿Seguro que deseas reiniciar el progreso?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Reiniciar",
        style: "destructive",
        onPress: async () => {
          try {
            const childId = await ensureChildId();
            await api.resetProgress(childId); // ✅ borra local
            await refresh(); // ✅ actualiza Progreso al instante
            Alert.alert("Listo ✅", "Se reinició el progreso.");
          } catch {
            Alert.alert("Ups 😅", "No se pudo reiniciar. Intenta de nuevo.");
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.container}>
        <Text style={[styles.title, { color: theme.textOnBg }]}>Ajustes ⚙️</Text>
        <Text style={[styles.subtitle, { color: theme.textSoftOnBg }]}>Personaliza la app</Text>

        {/* Edad */}
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={styles.cardTitle}>Edad / Dificultad 🎯</Text>
          <Text style={styles.cardSub}>Se sincroniza con Practicar</Text>

          <View style={styles.pillsRow}>
            <Pill label="4–6 🐣" active={ageGroup === "4-6"} onPress={() => setAgeGroup("4-6")} />
            <Pill label="7–8 🧩" active={ageGroup === "7-8"} onPress={() => setAgeGroup("7-8")} />
            <Pill label="9–10 🚀" active={ageGroup === "9-10"} onPress={() => setAgeGroup("9-10")} />
          </View>
        </View>

        {/* Tema */}
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={styles.cardTitle}>Tema visual 🎨</Text>
          <Text style={styles.cardSub}>Se aplica en toda la app</Text>

          <View style={styles.pillsRow}>
            {themes.map((t) => (
              <Pill key={t} label={t} active={t === themeName} onPress={() => setTheme(t)} />
            ))}
          </View>
        </View>

        {/* Info */}
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={styles.cardTitle}>Información 📘</Text>
          <Text style={styles.infoLine}>Matemáticas Kids</Text>
          <Text style={styles.infoLine}>Versión: 1.0.0</Text>
          <Text style={styles.infoLine}>Elaborada por: JESUS MAJIN</Text>
          <Text style={styles.infoLine}>Enfoque: Niños 4–10 años</Text>
        </View>

        {/* Reset */}
        <Pressable onPress={confirmReset} style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Reiniciar progreso 🧹</Text>
          <Text style={styles.dangerSub}>Solo para papás</Text>
        </Pressable>

        <View style={[styles.footer, { backgroundColor: theme.panelBg }]}>
          <Text style={[styles.footerText, { color: theme.textSoftOnBg }]}>
            Matemáticas Kids • Tema: {themeName}
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 34, fontWeight: "900", textAlign: "center", marginTop: 6 },
  subtitle: { fontSize: 15, fontWeight: "800", textAlign: "center", marginTop: 6, marginBottom: 12 },

  card: { borderRadius: 22, padding: 16, elevation: 4, marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: "900", color: "#1d2b36" },
  cardSub: { marginTop: 4, fontSize: 13, fontWeight: "800", opacity: 0.7 },

  pillsRow: { flexDirection: "row", gap: 10, marginTop: 12, flexWrap: "wrap" },
  pill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: "rgba(0,0,0,0.08)" },
  pillActive: { backgroundColor: "rgba(0,209,255,0.20)" },
  pillText: { fontSize: 13, fontWeight: "900", color: "rgba(29,43,54,0.75)" },
  pillTextActive: { color: "#0B486B" },

  infoLine: { marginTop: 8, fontSize: 13, fontWeight: "800", color: "rgba(29,43,54,0.85)" },

  dangerCard: {
    borderRadius: 22,
    padding: 16,
    backgroundColor: "rgba(255, 60, 60, 0.22)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
  },
  dangerTitle: { fontSize: 18, fontWeight: "900", color: "#fff" },
  dangerSub: { marginTop: 4, fontSize: 13, fontWeight: "800", color: "rgba(255,255,255,0.9)" },

  footer: { marginTop: 10, borderRadius: 16, padding: 10, alignItems: "center" },
  footerText: { fontSize: 13, fontWeight: "800" },
});
