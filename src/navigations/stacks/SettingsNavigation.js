import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";

import { SettingsScreen } from "../../screens/Settings/SettingsScreen";

const Stack = createNativeStackNavigator();

export function SettingsNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.settings.settings} component={SettingsScreen} />
    </Stack.Navigator>
  );
}
