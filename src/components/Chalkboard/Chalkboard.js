import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, Pressable, PanResponder } from "react-native";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";

function buildPath(points) {
  if (!points.length) return "";
  const [p0, ...rest] = points;
  let d = `M ${p0.x} ${p0.y}`;
  for (const p of rest) d += ` L ${p.x} ${p.y}`;
  return d;
}

function Btn({ label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, pressed && { transform: [{ scale: 0.98 }] }]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

function ColorDot({ color, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.dot,
        { backgroundColor: color },
        active && styles.dotActive,
      ]}
    />
  );
}

export function Chalkboard({ height = 220, title = "Pizarrón ✍️" }) {
  const [strokes, setStrokes] = useState([]); // [{ d, color, width }]
  const [currentPts, setCurrentPts] = useState([]); // [{x,y}]
  const [color, setColor] = useState("#F7F7F7");
  const [width, setWidth] = useState(6);

  const colors = useMemo(
    () => ["#F7F7F7", "#FFD166", "#06D6A0", "#4B6BFF", "#FF4D6D", "#B892FF"],
    []
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,

        onPanResponderGrant: (evt) => {
          const { locationX, locationY } = evt.nativeEvent;
          setCurrentPts([{ x: locationX, y: locationY }]);
        },

        onPanResponderMove: (evt) => {
          const { locationX, locationY } = evt.nativeEvent;
          setCurrentPts((prev) => [...prev, { x: locationX, y: locationY }]);
        },

        onPanResponderRelease: () => {
          const d = buildPath(currentPts);
          if (d) {
            setStrokes((prev) => [...prev, { d, color, width }]);
          }
          setCurrentPts([]);
        },

        onPanResponderTerminate: () => setCurrentPts([]),
      }),
    [currentPts, color, width]
  );

  const undo = () => setStrokes((prev) => prev.slice(0, -1));
  const clear = () => {
    setStrokes([]);
    setCurrentPts([]);
  };

  const currentD = buildPath(currentPts);

  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.headerBtns}>
          <Btn label="↩️ Deshacer" onPress={undo} />
          <Btn label="🧽 Borrar" onPress={clear} />
        </View>
      </View>

      <LinearGradient
        colors={["#0C1B2A", "#0B486B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.board, { height }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.noise} />

        <Svg width="100%" height="100%">
          {strokes.map((s, i) => (
            <Path
              key={String(i)}
              d={s.d}
              stroke={s.color}
              strokeWidth={s.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity={0.95}
            />
          ))}

          {!!currentD && (
            <Path
              d={currentD}
              stroke={color}
              strokeWidth={width}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity={0.95}
            />
          )}
        </Svg>
      </LinearGradient>

      <View style={styles.tools}>
        <View style={styles.toolBox}>
          <Text style={styles.toolTitle}>Color</Text>
          <View style={styles.dotsRow}>
            {colors.map((c) => (
              <ColorDot key={c} color={c} active={c === color} onPress={() => setColor(c)} />
            ))}
          </View>
        </View>

        <View style={styles.toolBox}>
          <Text style={styles.toolTitle}>Grosor</Text>
          <View style={styles.thickRow}>
            <Btn label="➖" onPress={() => setWidth((w) => Math.max(3, w - 1))} />
            <Text style={styles.thickValue}>{width}</Text>
            <Btn label="➕" onPress={() => setWidth((w) => Math.min(14, w + 1))} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 14 },

  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  title: { fontSize: 14, fontWeight: "900", color: "#fff" },
  headerBtns: { flexDirection: "row", gap: 8 },

  btn: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
  },
  btnText: { color: "#fff", fontWeight: "900", fontSize: 12 },

  board: {
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.35)",
    elevation: 6,
  },
  noise: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(255,255,255,0.06)" },

  tools: { marginTop: 10, flexDirection: "row", gap: 12 },
  toolBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  toolTitle: { color: "#fff", fontWeight: "900", fontSize: 12, marginBottom: 8 },

  dotsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  dot: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: "rgba(255,255,255,0.35)" },
  dotActive: { borderColor: "#fff", transform: [{ scale: 1.08 }] },

  thickRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  thickValue: { color: "#fff", fontWeight: "900", fontSize: 14 },
});
