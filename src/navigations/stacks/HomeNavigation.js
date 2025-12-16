import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";

import { HomeScreen } from "../../screens/Home/HomeScreen";
import { TableScreen } from "../../screens/Home/TableScreen";
import { ApiTestScreen } from "../../screens/Home/ApiTestScreen";

const Stack = createNativeStackNavigator();

export function HomeNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.home.home} component={HomeScreen} />
      <Stack.Screen name={screens.tab.home.table} component={TableScreen} />
      <Stack.Screen name={screens.tab.home.apiTest} component={ApiTestScreen} />
    </Stack.Navigator>
  );
}
