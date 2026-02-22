import { useEffect, useState } from "react";
import { ImageBackground, Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { DefaultTheme as NavigationDefaultTheme, NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ActivityIndicator, PaperProvider, Text } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import AppTabs from "../navigation/AppTabs";
import { useWeather, WeatherProvider } from "../context/WeatherContext";
import { materialTheme } from "../theme/materialTheme";

const isExpoGo = Constants.appOwnership === "expo";
if (!isExpoGo) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function AppScreen() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={materialTheme}>
        <WeatherProvider>
          <AppContent />
        </WeatherProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const cupertinoSurface = Platform.OS === "ios";
  const { loading } = useWeather();
  const [minimumWelcomeDone, setMinimumWelcomeDone] = useState(false);
  const navigationTheme = {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      background: "transparent",
      card: "#F5FBFF",
      text: "#144B68",
      primary: "#0C7B93",
      border: "rgba(188,217,239,0.7)",
    },
  };

  useEffect(() => {
    const timer = setTimeout(() => setMinimumWelcomeDone(true), 1600);
    return () => clearTimeout(timer);
  }, []);

  const showWelcome = !minimumWelcomeDone || loading;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <LinearGradient colors={["#DFF4FF", "#E8FFF9"]} style={StyleSheet.absoluteFill} />
      <StatusBar style="dark" />
      {showWelcome ? (
        <ImageBackground source={require("../../assets/logo.png")} style={styles.welcomeFull} resizeMode="cover">
          <LinearGradient colors={["rgba(12,22,46,0.72)", "rgba(14,39,76,0.78)"]} style={styles.welcomeOverlay}>
            <Text variant="headlineSmall" style={styles.welcomeTitle}>
              SkyCast
            </Text>
            <Text variant="bodyMedium" style={styles.welcomeSubtitle}>
              Live weather, forecasts, and air quality
            </Text>
            <ActivityIndicator color="#FFFFFF" style={styles.welcomeSpinner} />
          </LinearGradient>
        </ImageBackground>
      ) : cupertinoSurface ? (
        <View style={styles.cupertinoShell}>
          <NavigationContainer theme={navigationTheme}>
            <AppTabs />
          </NavigationContainer>
        </View>
      ) : (
        <NavigationContainer theme={navigationTheme}>
          <AppTabs />
        </NavigationContainer>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EAF7FF",
  },
  cupertinoShell: {
    flex: 1,
    backgroundColor: "transparent",
  },
  welcomeFull: {
    flex: 1,
  },
  welcomeOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 6,
  },
  welcomeSubtitle: {
    color: "rgba(255,255,255,0.84)",
    textAlign: "center",
  },
  welcomeSpinner: {
    marginTop: 18,
  },
});
