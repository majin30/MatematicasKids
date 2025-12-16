import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../context/ThemeContext";
import { useAge } from "../../context/AgeContext";
import { useProgress } from "../../context/ProgressContext";

function StatBox({ title, value, emoji }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

function OpRow({ label, emoji, stats }) {
  return (
    <View style={styles.opRow}>
      <Text style={styles.opLabel}>
        {emoji} {label}
      </Text>
      <View style={styles.opNums}>
        <Text style={styles.opNum}>✅ {stats.correct}</Text>
        <Text style={styles.opNum}>❌ {stats.wrong}</Text>
        <Text style={styles.opNum}>🎯 {stats.total}</Text>
      </View>
    </View>
  );
}

export function ProgressScreen() {
  const { theme } = useTheme();
  const { ageGroup } = useAge();
  const { summary } = useProgress();

  const ageLabel =
    ageGroup === "4-6"
      ? "4–6 🐣 Inicial"
      : ageGroup === "7-8"
      ? "7–8 🧩 Medio"
      : "9–10 🚀 Avanzado";

  const precision = useMemo(() => {
    const total = summary.totalAttempts || 0;
    const ok = summary.correctAttempts || 0;
    return total === 0 ? 0 : Math.round((ok / total) * 100);
  }, [summary]);

  const medal = useMemo(() => {
    if (summary.correctAttempts >= 50) return "🥇 Campeón";
    if (summary.correctAttempts >= 25) return "🥈 Pro";
    if (summary.correctAttempts >= 10) return "🥉 En progreso";
    return "🏅 Sin medalla";
  }, [summary]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.bg}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.title, { color: theme.textOnBg }]}>Progreso 🏆</Text>

          <View style={styles.bigCard}>
            <Text style={styles.bigCardTitle}>Resumen 🎯</Text>

            <View style={styles.topPills}>
              <View style={styles.pill}>
                <Text style={styles.pillTitle}>Edad</Text>
                <Text style={styles.pillValue}>{ageLabel}</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillTitle}>Medalla</Text>
                <Text style={styles.pillValue}>{medal}</Text>
              </View>
            </View>

            <View style={styles.statsGrid}>
              <StatBox title="Correctas" value={summary.correctAttempts} emoji="✅" />
              <StatBox title="Incorrectas" value={summary.wrongAttempts} emoji="❌" />
              <StatBox title="Intentos" value={summary.totalAttempts} emoji="🎯" />
              <StatBox title="Precisión" value={`${precision}%`} emoji="⭐" />
            </View>

            <Text style={styles.sectionTitle}>Por operación 🎮</Text>

            <View style={styles.opsBox}>
              <OpRow label="Suma" emoji="➕" stats={summary.byOp?.add || { total: 0, correct: 0, wrong: 0 }} />
              <OpRow label="Resta" emoji="➖" stats={summary.byOp?.sub || { total: 0, correct: 0, wrong: 0 }} />
              <OpRow label="Multiplicar" emoji="✖️" stats={summary.byOp?.mul || { total: 0, correct: 0, wrong: 0 }} />
              <OpRow label="Dividir" emoji="➗" stats={summary.byOp?.div || { total: 0, correct: 0, wrong: 0 }} />
            </View>

            <Text style={styles.tip}>
              Consejo ⭐: Practica 5 minutos diarios para subir tu precisión.
            </Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 28 },

  title: { fontSize: 44, fontWeight: "900", textAlign: "center", marginTop: 10 },

  bigCard: {
    borderRadius: 26,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  bigCardTitle: { textAlign: "center", color: "#fff", fontWeight: "900", fontSize: 18, marginBottom: 12 },

  topPills: { flexDirection: "row", gap: 10 },
  pill: {
    flex: 1,
    borderRadius: 18,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  pillTitle: { color: "rgba(255,255,255,0.85)", fontWeight: "900", fontSize: 12 },
  pillValue: { marginTop: 6, color: "#fff", fontWeight: "900", fontSize: 14 },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  statBox: {
    width: "48%",
    borderRadius: 20,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
  },
  statEmoji: { fontSize: 22 },
  statValue: { marginTop: 6, fontSize: 26, fontWeight: "900", color: "#fff" },
  statTitle: { marginTop: 4, fontSize: 13, fontWeight: "900", color: "rgba(255,255,255,0.9)" },

  sectionTitle: { marginTop: 16, color: "#fff", fontWeight: "900", fontSize: 16 },

  opsBox: {
    marginTop: 10,
    borderRadius: 20,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    gap: 10,
  },
  opRow: {
    borderRadius: 16,
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  opLabel: { color: "#fff", fontWeight: "900", fontSize: 14 },
  opNums: { marginTop: 8, flexDirection: "row", justifyContent: "space-between" },
  opNum: { color: "rgba(255,255,255,0.92)", fontWeight: "900" },

  tip: {
    marginTop: 14,
    textAlign: "center",
    color: "rgba(255,255,255,0.92)",
    fontWeight: "900",
  },
});
