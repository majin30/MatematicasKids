import React, { useRef } from "react";
import { Text, StyleSheet, Pressable, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export function ArcadeButton({
  title,
  emoji,
  onPress,
  colors = ["#FFFFFF", "#E5E7EB"],
  big = false,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () =>
    Animated.spring(scale, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();

  const pressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <LinearGradient colors={colors} style={[styles.btn, big && styles.big]}>
          {/* brillo */}
          <LinearGradient
            colors={["rgba(255,255,255,0.6)", "rgba(255,255,255,0)"]}
            style={styles.shine}
          />

          <Text style={styles.emoji}>{emoji}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.tap}>TOCAR ▶</Text>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 26,
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.6)",
    overflow: "hidden",
  },
  big: {
    paddingVertical: 28,
  },
  shine: {
    position: "absolute",
    top: -40,
    left: -40,
    width: 160,
    height: 160,
    borderRadius: 999,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    marginTop: 6,
    fontSize: 22,
    fontWeight: "900",
    color: "#1d2b36",
  },
  tap: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "900",
    color: "rgba(29,43,54,0.7)",
  },
});
