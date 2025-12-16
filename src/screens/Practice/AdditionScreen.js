import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Animated,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../context/ThemeContext";
import { useAge } from "../../context/AgeContext";
import { useSession } from "../../context/SessionContext";
import { useProgress } from "../../context/ProgressContext";
import { api } from "../../api/client";

// ✅ IMPORT DEFAULT (igual que tu DivisionScreen)
import Chalkboard from "../../components/Chalkboard";

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeProblem(ageGroup) {
  if (ageGroup === "4-6") return { a: rand(0, 10), b: rand(0, 10) };
  if (ageGroup === "7-8") return { a: rand(5, 30), b: rand(5, 30) };
  return { a: rand(10, 80), b: rand(10, 80) };
}

function GameBtn({ label, onPress, variant = "primary" }) {
  return (
    <Pressable onPress={onPress} style={[styles.btn, variant === "ghost" && styles.btnGhost]}>
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

export function AdditionScreen() {
  const { theme } = useTheme();
  const { ageGroup } = useAge();
  const { ensureChildId } = useSession();
  const { refresh } = useProgress();
  const { height } = useWindowDimensions();

  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [streak, setStreak] = useState(0);

  const t = useRef(null);
  const pulse = useRef(new Animated.Value(1)).current;

  const headerH = 86;
  const cardH = 250;
  const boardHeight = Math.max(220, Math.min(320, height - (headerH + cardH + 140)));

  const newProblem = () => {
    const p = makeProblem(ageGroup);
    setA(p.a);
    setB(p.b);
    setAnswer("");
    setFeedback("");
  };

  useEffect(() => {
    newProblem();
    return () => t.current && clearTimeout(t.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ageGroup]);

  const correct = a + b;

  const celebrate = () => {
    Animated.sequence([
      Animated.spring(pulse, { toValue: 1.05, useNativeDriver: true }),
      Animated.spring(pulse, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  };

  const submit = async () => {
    const user = Number(String(answer).replace(",", "."));
    const ok = user === correct;

    setFeedback(ok ? "🎯 ¡Perfecto!" : `💥 Era ${correct}`);
    setStreak((s) => (ok ? s + 1 : 0));
    if (ok) celebrate();

    try {
      const id = await ensureChildId();

      // ✅ guarda intento en backend
      await api.saveAttempt({
        childId: id,
        op: "add",
        a,
        b,
        userAnswer: user,
        correctAnswer: correct,
        isCorrect: ok,
        ageGroup,
      });

      // ✅ refresca resumen (para que progreso cambie)
      await refresh();
    } catch {}

    if (ok) {
      t.current && clearTimeout(t.current);
      t.current = setTimeout(newProblem, 650);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.bg}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={styles.iconBubble}>
              <Text style={styles.iconText}>➕</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.hTitle, { color: theme.textOnBg }]}>Sumar</Text>
              <Text style={[styles.hSub, { color: theme.textSoftOnBg }]}>Racha 🔥 {streak}</Text>
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale: pulse }] }}>
            <LinearGradient
              colors={["rgba(255,255,255,0.26)", "rgba(90,170,255,0.20)", "rgba(0,0,0,0.12)"]}
              style={styles.card}
            >
              <Text style={styles.cardTop}>Modo videojuego 🎮</Text>

              <Text style={styles.problem}>
                {a} + {b} =
              </Text>

              <TextInput
                value={answer}
                onChangeText={setAnswer}
                keyboardType="numeric"
                placeholder="Respuesta"
                placeholderTextColor="rgba(255,255,255,0.65)"
                style={styles.input}
              />

              {!!feedback && <Text style={styles.feedback}>{feedback}</Text>}

              <View style={styles.row}>
                <GameBtn label="Responder ✅" onPress={submit} />
                <GameBtn label="Otro 🎲" onPress={newProblem} variant="ghost" />
              </View>
            </LinearGradient>
          </Animated.View>

          <Text style={styles.boardTitle}>Pizarrón ✍️</Text>
          <Chalkboard
            height={boardHeight}
            strokeWidth={2.0}
            backgroundColor="#FFFFFF"
            strokeColor="#111111"
          />
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, padding: 16 },

  header: { flexDirection: "row", alignItems: "center", gap: 12, height: 76 },
  iconBubble: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: { fontSize: 26, color: "#fff" },
  hTitle: { fontSize: 30, fontWeight: "900" },
  hSub: { marginTop: 4, fontSize: 14, fontWeight: "800" },

  card: {
    marginTop: 10,
    borderRadius: 26,
    padding: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.22)",
    elevation: 10,
  },
  cardTop: { textAlign: "center", fontWeight: "900", color: "rgba(255,255,255,0.92)" },

  problem: { marginTop: 10, fontSize: 40, fontWeight: "900", color: "#fff", textAlign: "center" },

  input: {
    marginTop: 12,
    height: 54,
    borderRadius: 18,
    paddingHorizontal: 14,
    color: "#fff",
    fontWeight: "900",
    fontSize: 18,
    backgroundColor: "rgba(0,0,0,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },

  feedback: { marginTop: 10, textAlign: "center", color: "#fff", fontWeight: "900", fontSize: 16 },

  row: { flexDirection: "row", gap: 10, marginTop: 12 },

  btn: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.24)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.24)",
  },
  btnGhost: { backgroundColor: "rgba(0,0,0,0.12)" },
  btnText: { color: "#fff", fontWeight: "900" },

  boardTitle: { marginTop: 12, textAlign: "center", color: "#fff", fontWeight: "900", fontSize: 16 },
});
