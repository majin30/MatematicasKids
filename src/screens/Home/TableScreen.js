import React, { useMemo, useRef } from "react";
import { View, Text, StyleSheet, Pressable, FlatList, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";

const rowGradients = [
  ["#C6FFDD", "#FBD786"],
  ["#FFDEE9", "#B5FFFC"],
  ["#E0C3FC", "#8EC5FC"],
  ["#FBC2EB", "#A6C1EE"],
  ["#FFE29F", "#FFA99F"],
  ["#A1FFCE", "#FAFFD1"],
];

function Bubble({ style, opacity = 0.22 }) {
  return <View style={[styles.bubble, { opacity }, style]} />;
}

function FancyRow({ n, i, result, colors }) {
  const pop = useRef(new Animated.Value(0.98)).current;

  React.useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  }, [pop]);

  return (
    <Animated.View style={{ transform: [{ scale: pop }], marginBottom: 12 }}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.rowCard}>
        {/* brillo */}
        <LinearGradient
          colors={["rgba(255,255,255,0.55)", "rgba(255,255,255,0)"]}
          style={styles.rowShine}
        />

        <View style={styles.rowLeft}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.operation}>{n} × {i}</Text>
        </View>

        <View style={styles.resultBubble}>
          <Text style={styles.equal}>=</Text>
          <Text style={styles.result}>{result}</Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

export function TableScreen({ route, navigation }) {
  const { theme } = useTheme();
  const n = route?.params?.n ?? 0;

  const data = useMemo(
    () => Array.from({ length: 11 }, (_, i) => ({ i, result: n * i })),
    [n]
  );

  const headerColors = ["#FFFFFF", "rgba(255,255,255,0.70)"];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={theme.screenGradient} style={styles.container}>
        {/* Fondo con burbujas */}
        <Bubble style={{ top: 20, left: 20, width: 90, height: 90 }} />
        <Bubble style={{ top: 120, right: 30, width: 120, height: 120 }} opacity={0.18} />
        <Bubble style={{ bottom: 90, left: 30, width: 140, height: 140 }} opacity={0.16} />
        <Bubble style={{ bottom: 20, right: 20, width: 80, height: 80 }} opacity={0.20} />

        {/* Encabezado arcade */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { backgroundColor: theme.panelBg }]}
          >
            <Text style={[styles.backText, { color: theme.textOnBg }]}>⬅️</Text>
          </Pressable>

          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={[styles.bigTitle, { color: theme.textOnBg }]}>
              Tabla del {n} 🧮
            </Text>
            <Text style={[styles.subTitle, { color: theme.textSoftOnBg }]}>
              del 0 al 10 • ¡Vamos a jugar!
            </Text>
          </View>

          <View style={{ width: 54 }} />
        </View>

        <LinearGradient colors={headerColors} style={styles.panel}>
          <View style={styles.panelHeader}>
            <Text style={styles.panelHeaderText}>🎮 Operaciones</Text>
            <Text style={styles.panelHint}>Desliza para ver todas</Text>
          </View>

          <FlatList
            data={data}
            keyExtractor={(item) => String(item.i)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 14 }}
            renderItem={({ item, index }) => (
              <FancyRow
                n={n}
                i={item.i}
                result={item.result}
                colors={rowGradients[index % rowGradients.length]}
              />
            )}
          />
        </LinearGradient>

        {/* Tip inferior */}
        <View style={[styles.tipBox, { backgroundColor: theme.panelBg }]}>
          <Text style={[styles.tipText, { color: theme.textOnBg }]}>
            Tip ⭐: di en voz alta “{n} por {n}” para memorizar más rápido
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  bubble: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
  },

  topBar: { flexDirection: "row", alignItems: "center", marginTop: 6, marginBottom: 12 },
  backBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 20, fontWeight: "900" },

  bigTitle: {
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  subTitle: { marginTop: 2, fontSize: 14, fontWeight: "900", textAlign: "center" },

  panel: {
    flex: 1,
    borderRadius: 26,
    padding: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.6)",
    elevation: 7,
    overflow: "hidden",
  },

  panelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  panelHeaderText: { fontSize: 16, fontWeight: "900", color: "#1d2b36" },
  panelHint: { fontSize: 12, fontWeight: "900", opacity: 0.65, color: "#1d2b36" },

  rowCard: {
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.7)",
    overflow: "hidden",
    elevation: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowShine: {
    position: "absolute",
    top: -45,
    left: -45,
    width: 160,
    height: 160,
    borderRadius: 999,
  },

  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  star: { fontSize: 20 },
  operation: { fontSize: 18, fontWeight: "900", color: "#1d2b36" },

  resultBubble: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.70)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  equal: { fontSize: 16, fontWeight: "900", color: "rgba(29,43,54,0.65)", marginRight: 6 },
  result: { fontSize: 18, fontWeight: "900", color: "#1d2b36" },

  tipBox: { marginTop: 12, borderRadius: 18, padding: 12, alignItems: "center" },
  tipText: { fontSize: 14, fontWeight: "900", textAlign: "center" },
});
