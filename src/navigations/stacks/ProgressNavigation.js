import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";

import { ProgressScreen } from "../../screens/Progress/ProgressScreen";

const Stack = createNativeStackNavigator();

export function ProgressNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.progress.progress} component={ProgressScreen} />
    </Stack.Navigator>
  );
}
