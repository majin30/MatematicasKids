import React, { useMemo, useRef } from "react";
import { View, Text, StyleSheet, Pressable, Animated, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../context/ThemeContext";
import { useAge } from "../../context/AgeContext";
import { screens } from "../../utils";

function AgePill({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.agePill, active && styles.agePillActive]}>
      <Text style={[styles.ageText, active && styles.ageTextActive]}>{label}</Text>
    </Pressable>
  );
}

function ModernButton({ title, emoji, colors, onPress }) {
  const s = useRef(new Animated.Value(1)).current;

  const inAnim = () => Animated.spring(s, { toValue: 0.96, useNativeDriver: true }).start();
  const outAnim = () => Animated.spring(s, { toValue: 1, friction: 4, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={inAnim} onPressOut={outAnim} style={styles.btnWrap}>
      <Animated.View style={{ transform: [{ scale: s }] }}>
        <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.btn}>
          <View style={styles.btnGlow} />
          <Text style={styles.btnEmoji}>{emoji}</Text>
          <Text style={styles.btnTitle}>{title}</Text>
          <Text style={styles.btnHint}>Tocar ➜</Text>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

export function PracticeMenuScreen({ navigation }) {
  const { theme } = useTheme();
  const { ageGroup, setAgeGroup } = useAge();
  const { height } = useWindowDimensions();

  const subtitle = useMemo(() => {
    if (ageGroup === "4-6") return "Nivel: 🐣 Fácil";
    if (ageGroup === "7-8") return "Nivel: 🧩 Medio";
    return "Nivel: 🚀 Avanzado";
  }, [ageGroup]);

  // sin scroll: ajustamos padding y tamaños para que quepa
  const compact = height < 740;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={[styles.bg, compact && { paddingVertical: 10 }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textOnBg }]}>Practicar</Text>
          <Text style={[styles.sub, { color: theme.textSoftOnBg }]}>{subtitle}</Text>
        </View>

        <View style={styles.ageRow}>
          <AgePill label="4–6 🐣" active={ageGroup === "4-6"} onPress={() => setAgeGroup("4-6")} />
          <AgePill label="7–8 🧩" active={ageGroup === "7-8"} onPress={() => setAgeGroup("7-8")} />
          <AgePill label="9–10 🚀" active={ageGroup === "9-10"} onPress={() => setAgeGroup("9-10")} />
        </View>

        <View style={[styles.grid, compact && { gap: 10 }]}>
          <ModernButton
            title="Sumas"
            emoji="➕"
            colors={["rgba(255,255,255,0.30)", "rgba(0,255,190,0.18)", "rgba(0,0,0,0.12)"]}
            onPress={() => navigation.navigate(screens.tab.practice.add)}
          />
          <ModernButton
            title="Restas"
            emoji="➖"
            colors={["rgba(255,255,255,0.30)", "rgba(255,90,90,0.20)", "rgba(0,0,0,0.12)"]}
            onPress={() => navigation.navigate(screens.tab.practice.sub)}
          />
          <ModernButton
            title="Multiplicar"
            emoji="✖️"
            colors={["rgba(255,255,255,0.30)", "rgba(160,110,255,0.22)", "rgba(0,0,0,0.12)"]}
            onPress={() => navigation.navigate(screens.tab.practice.mul)}
          />
          <ModernButton
            title="Dividir"
            emoji="➗"
            colors={["rgba(255,255,255,0.30)", "rgba(90,170,255,0.22)", "rgba(0,0,0,0.12)"]}
            onPress={() => navigation.navigate(screens.tab.practice.div)}
          />
        </View>

        <View style={[styles.footer, { backgroundColor: theme.panelBg }]}>
          <Text style={[styles.footerText, { color: theme.textSoftOnBg }]}>
            Tip: usa el pizarrón para ayudarte ✍️
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, paddingHorizontal: 16, paddingVertical: 14 },

  header: { alignItems: "center", marginTop: 4 },
  title: { fontSize: 38, fontWeight: "900", textAlign: "center" },
  sub: { marginTop: 6, fontSize: 14, fontWeight: "800" },

  ageRow: { flexDirection: "row", gap: 10, justifyContent: "center", marginTop: 12, flexWrap: "wrap" },
  agePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  agePillActive: { backgroundColor: "rgba(255,255,255,0.26)" },
  ageText: { fontWeight: "900", color: "rgba(255,255,255,0.88)" },
  ageTextActive: { color: "#ffffff" },

  grid: {
    flex: 1,
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    alignContent: "flex-start",
  },

  btnWrap: { width: "48%" },
  btn: {
    borderRadius: 24,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.22)",
    elevation: 10,
    overflow: "hidden",
    minHeight: 132,
    justifyContent: "center",
  },
  btnGlow: {
    position: "absolute",
    top: -40,
    left: -40,
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    transform: [{ rotate: "20deg" }],
  },
  btnEmoji: { fontSize: 34 },
  btnTitle: { marginTop: 8, fontSize: 18, fontWeight: "900", color: "#fff" },
  btnHint: { marginTop: 6, fontSize: 12, fontWeight: "900", color: "rgba(255,255,255,0.85)" },

  footer: { borderRadius: 18, padding: 12, alignItems: "center" },
  footerText: { fontSize: 13, fontWeight: "800", textAlign: "center" },
});
