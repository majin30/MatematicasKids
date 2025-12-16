import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import { AgeProvider } from "./src/context/AgeContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import { SessionProvider } from "./src/context/SessionContext";
import { ProgressProvider } from "./src/context/ProgressContext";

import { AppNavigation } from "./src/navigations";

export default function App() {
  return (
    <AgeProvider>
      <ThemeProvider>
        <SessionProvider>
          <ProgressProvider>
            <NavigationContainer>
              <AppNavigation />
            </NavigationContainer>
          </ProgressProvider>
        </SessionProvider>
      </ThemeProvider>
    </AgeProvider>
  );
}
