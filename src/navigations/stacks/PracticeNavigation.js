import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";

import { PracticeMenuScreen } from "../../screens/Practice/PracticeMenuScreen";
import { AgeSelectScreen } from "../../screens/Practice/AgeSelectScreen";
import { AdditionScreen } from "../../screens/Practice/AdditionScreen";
import { SubtractionScreen } from "../../screens/Practice/SubtractionScreen";
import { MultiplicationScreen } from "../../screens/Practice/MultiplicationScreen";
import { DivisionScreen } from "../../screens/Practice/DivisionScreen";

const Stack = createNativeStackNavigator();

export function PracticeNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.practice.menu} component={PracticeMenuScreen} />
      <Stack.Screen name={screens.tab.practice.age} component={AgeSelectScreen} />
      <Stack.Screen name={screens.tab.practice.add} component={AdditionScreen} />
      <Stack.Screen name={screens.tab.practice.sub} component={SubtractionScreen} />
      <Stack.Screen name={screens.tab.practice.mul} component={MultiplicationScreen} />
      <Stack.Screen name={screens.tab.practice.div} component={DivisionScreen} />
    </Stack.Navigator>
  );
}
