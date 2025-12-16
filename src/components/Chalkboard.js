import React, { useMemo, useRef, useState } from "react";
import { View, StyleSheet, PanResponder, Pressable, Text } from "react-native";
import Svg, { Path } from "react-native-svg";

function pointsToPath(points) {
  if (!points || points.length === 0) return "";
  const [first, ...rest] = points;
  let d = `M ${first.x} ${first.y}`;
  for (const p of rest) d += ` L ${p.x} ${p.y}`;
  return d;
}

export default function Chalkboard({
  height = 380,
  strokeWidth = 2.2,
  backgroundColor = "#FFFFFF",
  strokeColor = "#111111",
}) {
  const [strokes, setStrokes] = useState([]); // { points: [{x,y}], id }
  const [current, setCurrent] = useState([]);

  const layoutRef = useRef({ w: 1, h: 1 });

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (evt) => {
          const { locationX: x, locationY: y } = evt.nativeEvent;
          setCurrent([{ x, y }]);
        },
        onPanResponderMove: (evt) => {
          const { locationX: x, locationY: y } = evt.nativeEvent;
          setCurrent((prev) => [...prev, { x, y }]);
        },
        onPanResponderRelease: () => {
          if (current.length > 1) {
            setStrokes((prev) => [...prev, { id: Date.now() + Math.random(), points: current }]);
          }
          setCurrent([]);
        },
      }),
    [current]
  );

  const clear = () => {
    setStrokes([]);
    setCurrent([]);
  };

  const undo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  return (
    <View style={styles.wrap}>
      <View
        style={[styles.board, { height, backgroundColor }]}
        onLayout={(e) => {
          layoutRef.current = { w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height };
        }}
        {...panResponder.panHandlers}
      >
        <Svg width="100%" height="100%">
          {strokes.map((s) => (
            <Path
              key={s.id}
              d={pointsToPath(s.points)}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ))}
          {current.length > 0 && (
            <Path
              d={pointsToPath(current)}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
        </Svg>
      </View>

      <View style={styles.controls}>
        <Pressable onPress={undo} style={[styles.ctrlBtn, styles.ctrlSoft]}>
          <Text style={styles.ctrlText}>↩️ Deshacer</Text>
        </Pressable>
        <Pressable onPress={clear} style={[styles.ctrlBtn, styles.ctrlDanger]}>
          <Text style={styles.ctrlText}>🧽 Borrar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 10 },
  board: {
    width: "100%",
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.12)",
    elevation: 6,
  },
  controls: { flexDirection: "row", gap: 10, marginTop: 10 },
  ctrlBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1,
  },
  ctrlSoft: { backgroundColor: "rgba(0,0,0,0.06)", borderColor: "rgba(0,0,0,0.10)" },
  ctrlDanger: { backgroundColor: "rgba(255,60,60,0.12)", borderColor: "rgba(255,60,60,0.25)" },
  ctrlText: { fontWeight: "900", color: "rgba(0,0,0,0.75)" },
});
