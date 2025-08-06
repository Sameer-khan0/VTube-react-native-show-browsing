
import React, { useState, createContext } from "react";
import {
  NavigationContainer,
  DefaultTheme as NavLightTheme,
  DarkTheme as NavDarkTheme,
} from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StyleSheet } from "react-native";
import FavoritesProvider from "./context";
import MainNavigator from "./navigation";
import { LightTheme, DarkTheme } from "./theme";

export const ThemeContext = createContext();

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const paperTheme = isDarkMode ? DarkTheme : LightTheme;
  const navigationTheme = isDarkMode ? NavDarkTheme : NavLightTheme;

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <GestureHandlerRootView style={styles.container}>
      <FavoritesProvider>
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
          <PaperProvider theme={paperTheme}>
            <NavigationContainer theme={navigationTheme}>
              <MainNavigator />
            </NavigationContainer>
          </PaperProvider>
        </ThemeContext.Provider>
      </FavoritesProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
