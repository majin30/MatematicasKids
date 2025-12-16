import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAge } from "../../context/AgeContext";
import { useTheme } from "../../context/ThemeContext";
import { useSession } from "../../context/SessionContext";
import { api } from "../../api/client";

function AgeCard({ title, sub, emoji, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.98 }] }]}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSub}>{sub}</Text>
      <Text style={styles.tap}>Tocar ➜</Text>
    </Pressable>
  );
}

export function AgeSelectScreen({ navigation }) {
  const { setAgeGroup, ageGroup } = useAge();
  const { theme } = useTheme();
  const { childId } = useSession();

  const pick = async (value) => {
    setAgeGroup(value);
    if (childId) await api.saveSettings({ childId, ageGroup: value });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.container}>
        <Text style={[styles.title, { color: theme.textOnBg }]}>Elige tu edad 🎯</Text>
        <Text style={[styles.sub, { color: theme.textSoftOnBg }]}>
          Actual: {ageGroup}
        </Text>

        <View style={{ marginTop: 12 }}>
          <AgeCard title="4–6" sub="Fácil: números pequeños" emoji="🐣" onPress={() => pick("4-6")} />
          <AgeCard title="7–8" sub="Medio: más retos" emoji="🧩" onPress={() => pick("7-8")} />
          <AgeCard title="9–10" sub="Avanzado: más rápido" emoji="🚀" onPress={() => pick("9-10")} />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 30, fontWeight: "900", textAlign: "center", marginTop: 6 },
  sub: { fontSize: 14, fontWeight: "900", textAlign: "center", marginTop: 6, opacity: 0.95 },

  card: {
    borderRadius: 22,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.55)",
    elevation: 6,
    marginBottom: 12,
  },
  emoji: { fontSize: 38 },
  cardTitle: { marginTop: 6, fontSize: 18, fontWeight: "900", color: "#1d2b36" },
  cardSub: { marginTop: 4, fontSize: 13, fontWeight: "800", color: "rgba(29,43,54,0.7)" },
  tap: { marginTop: 10, fontSize: 13, fontWeight: "900", opacity: 0.6 },
});
