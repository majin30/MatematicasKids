import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { screens } from "../utils";

import {
  HomeNavigation,
  PracticeNavigation,
  ProgressNavigation,
  SettingsNavigation,
} from "./stacks";

const Tab = createBottomTabNavigator();

function EmojiIcon({ emoji, focused }) {
  return <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>;
}

export function BottomTabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabelStyle: { fontWeight: "900", fontSize: 12 },
      }}
    >
      <Tab.Screen
        name={screens.tab.home.root}
        component={HomeNavigation}
        options={{
          tabBarLabel: "Tablas",
          tabBarIcon: ({ focused }) => <EmojiIcon emoji="📘" focused={focused} />,
        }}
      />

      <Tab.Screen
        name={screens.tab.practice.root}
        component={PracticeNavigation}
        options={{
          tabBarLabel: "Practicar",
          tabBarIcon: ({ focused }) => <EmojiIcon emoji="🎮" focused={focused} />,
        }}
      />

      <Tab.Screen
        name={screens.tab.progress.root}
        component={ProgressNavigation}
        options={{
          tabBarLabel: "Progreso",
          tabBarIcon: ({ focused }) => <EmojiIcon emoji="🏆" focused={focused} />,
        }}
      />

      <Tab.Screen
        name={screens.tab.settings.root}
        component={SettingsNavigation}
        options={{
          tabBarLabel: "Ajustes",
          tabBarIcon: ({ focused }) => <EmojiIcon emoji="⚙️" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}
