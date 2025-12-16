import React, { useRef } from "react";
import { Text, StyleSheet, FlatList, Pressable, Animated, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { screens } from "../../utils";
import { useTheme } from "../../context/ThemeContext";

const tables = Array.from({ length: 11 }, (_, i) => i);

const metalPalettes = [
  ["#F6F7FB", "#BFC7D5", "#FFFFFF"],
  ["#FFF6D6", "#D7B56D", "#FFF8E7"],
  ["#E9F3FF", "#78A7E6", "#F6FBFF"],
  ["#FFE9F3", "#D57AB6", "#FFF4FA"],
  ["#E7FFF4", "#55C9A6", "#F6FFFB"],
  ["#F2ECFF", "#8D7FE8", "#FBFAFF"],
  ["#FFF0E9", "#E58A5D", "#FFF8F3"],
  ["#E9FFFE", "#43C6C6", "#F6FFFF"],
  ["#FFF0FF", "#C56DE0", "#FFF8FF"],
  ["#E9FFF0", "#4AD66D", "#F7FFFA"],
  ["#EAF2FF", "#4B6BFF", "#F7FAFF"],
];

function MetallicCard({ n, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const pressOut = () => Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut} style={styles.cardWrap}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <LinearGradient
          colors={metalPalettes[n]}
          locations={[0, 0.55, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          <LinearGradient
            colors={["rgba(255,255,255,0.65)", "rgba(255,255,255,0)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.shine}
          />
          <Text style={styles.badgeText}>Tabla</Text>
          <Text style={styles.number}>{n}</Text>
          <Text style={styles.tap}>Tocar</Text>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

export function HomeScreen({ navigation }) {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={theme.screenGradient} style={styles.bg}>
        <Text style={[styles.title, { color: theme.textOnBg }]}>Matemáticas Kids</Text>
        <Text style={[styles.subtitle, { color: theme.textSoftOnBg }]}>Elige tu tabla favorita (0–10)</Text>

        <FlatList
          data={tables}
          numColumns={3}
          keyExtractor={(item) => String(item)}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <MetallicCard n={item} onPress={() => navigation.navigate(screens.tab.home.table, { n: item })} />
          )}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, paddingTop: 8 },
  title: { fontSize: 38, fontWeight: "900", textAlign: "center" },
  subtitle: { marginTop: 4, fontSize: 16, fontWeight: "800", textAlign: "center" },

  grid: { paddingHorizontal: 10, paddingTop: 12, paddingBottom: 18 },
  cardWrap: { flex: 1, margin: 8 },
  card: {
    minHeight: 120,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.55)",
    elevation: 6,
    overflow: "hidden",
  },
  shine: {
    position: "absolute",
    top: -40,
    left: -40,
    width: 130,
    height: 130,
    borderRadius: 999,
    transform: [{ rotate: "20deg" }],
  },
  badgeText: { position: "absolute", top: 10, fontSize: 12, fontWeight: "900", color: "rgba(0,0,0,0.6)" },
  number: { fontSize: 44, fontWeight: "900", color: "#1d2b36" },
  tap: { marginTop: 2, fontSize: 13, fontWeight: "900", color: "rgba(29,43,54,0.75)" },
});
