import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { screens } from "../../utils";

import { HomeStack } from "../stacks/HomeStack";
import { PracticeStack } from "../stacks/PracticeStack";
import { ProgressStack } from "../stacks/ProgressStack";
import { SettingsStack } from "../stacks/SettingsStack";

const Tab = createBottomTabNavigator();

export function BottomTabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabelStyle: { fontWeight: "900" },
      }}
    >
      <Tab.Screen
        name={screens.tab.home.root}
        component={HomeStack}
        options={{ tabBarLabel: "Tablas 📘" }}
      />
      <Tab.Screen
        name={screens.tab.practice.root}
        component={PracticeStack}
        options={{ tabBarLabel: "Practicar 🎮" }}
      />
      <Tab.Screen
        name={screens.tab.progress.root}
        component={ProgressStack}
        options={{ tabBarLabel: "Progreso 🏆" }}
      />
      <Tab.Screen
        name={screens.tab.settings.root}
        component={SettingsStack}
        options={{ tabBarLabel: "Ajustes ⚙️" }}
      />
    </Tab.Navigator>
  );
}
