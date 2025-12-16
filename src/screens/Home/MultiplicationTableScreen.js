import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export function MultiplicationTableScreen({ route, navigation }) {
  const n = route?.params?.n ?? 0;

  const rows = Array.from({ length: 11 }, (_, i) => ({
    i,
    left: `${n} × ${i}`,
    right: `${n * i}`,
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={["#0B132B", "#1C2541", "#5BC0BE", "#FDE74C"]}
        locations={[0, 0.4, 0.75, 1]}
        style={styles.bg}
      >
        {/* stickers decorativos */}
        <Text style={[styles.sticker, { top: 10, left: 14 }]}>🎈</Text>
        <Text style={[styles.sticker, { top: 18, right: 16 }]}>🧸</Text>
        <Text style={[styles.sticker, { top: 110, left: 18 }]}>🍭</Text>

        <View style={styles.top}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>⬅️</Text>
          </Pressable>

          <Text style={styles.title}>Tabla del {n}</Text>
          <Text style={styles.sub}>¡Vamos a aprender! ✨</Text>
        </View>

        <FlatList
          data={rows}
          keyExtractor={(item) => String(item.i)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <LinearGradient
              colors={
                item.i % 2 === 0
                  ? ["rgba(255,255,255,0.95)", "rgba(255,255,255,0.7)"]
                  : ["rgba(255,255,255,0.9)", "rgba(255,255,255,0.6)"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.row}
            >
              <View style={styles.pill}>
                <Text style={styles.left}>{item.left}</Text>
              </View>

              <Text style={styles.eq}>=</Text>

              <View style={styles.pillResult}>
                <Text style={styles.right}>{item.right}</Text>
              </View>
            </LinearGradient>
          )}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B132B" },
  bg: { flex: 1 },

  sticker: {
    position: "absolute",
    fontSize: 22,
    opacity: 0.95,
  },

  top: {
    paddingTop: 10,
    paddingHorizontal: 16,
    paddingBottom: 8,
    alignItems: "center",
  },
  backBtn: {
    position: "absolute",
    left: 14,
    top: 12,
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    elevation: 2,
  },
  backText: { fontSize: 16, fontWeight: "900" },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "white",
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  sub: { marginTop: 4, fontSize: 15, fontWeight: "800", color: "rgba(255,255,255,0.92)" },

  list: { paddingHorizontal: 16, paddingBottom: 18, paddingTop: 6 },

  row: {
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },

  pill: {
    backgroundColor: "rgba(91,192,190,0.20)",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    flex: 1,
    marginRight: 10,
  },
  pillResult: {
    backgroundColor: "rgba(253,231,76,0.22)",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    minWidth: 86,
    alignItems: "center",
    marginLeft: 10,
  },

  left: { fontSize: 20, fontWeight: "900", color: "#14213D", textAlign: "center" },
  eq: { fontSize: 18, fontWeight: "900", color: "rgba(20,33,61,0.45)" },
  right: { fontSize: 22, fontWeight: "900", color: "#14213D" },
});
