import { Image, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Chip, Text } from "react-native-paper";
import type { WeatherSnapshot } from "../types/weather";

type Props = {
  snapshot: WeatherSnapshot | null;
};

export function WeatherHero({ snapshot }: Props) {
  return (
    <LinearGradient colors={["#0C7B93", "#1D4E89", "#355070"]} style={styles.hero}>
      <View style={styles.rowTop}>
        <Text variant="titleMedium" style={styles.heroLabel}>
          Live Conditions
        </Text>
        <Text variant="labelLarge" style={styles.heroMeta}>
          Now
        </Text>
      </View>
      <View style={styles.heroMain}>
        <View style={styles.weatherTextBlock}>
          <Text variant="headlineSmall" style={styles.heroCity}>
            {snapshot?.current.city ?? "Your location"}
          </Text>
          <Text variant="displayMedium" style={styles.heroTemp}>
            {Math.round(snapshot?.current.temp ?? 0)}°C
          </Text>
          <Text variant="titleMedium" style={styles.heroDesc}>
            {snapshot?.current.description ?? "No weather data"}
          </Text>
        </View>
        <View style={styles.heroLogoShell}>
          <Image source={require("../../assets/logo.png")} style={styles.heroLogo} />
        </View>
      </View>
      <View style={styles.chips}>
        <Chip compact icon="water" style={styles.chip} textStyle={styles.chipText}>
          Humidity {snapshot?.current.humidity ?? "--"}%
        </Chip>
        <Chip compact icon="weather-windy" style={styles.chip} textStyle={styles.chipText}>
          Wind {Math.round(snapshot?.current.windSpeed ?? 0)} m/s
        </Chip>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 30,
    padding: 20,
    shadowColor: "#1F3552",
    shadowOpacity: 0.26,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 20,
    elevation: 8,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  weatherTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  heroLogoShell: {
    width: 88,
    height: 88,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroLogo: {
    width: 72,
    height: 72,
    borderRadius: 18,
  },
  heroLabel: {
    color: "#DFF4FF",
    letterSpacing: 0.4,
  },
  heroMeta: {
    color: "#DFF4FF",
    backgroundColor: "rgba(255,255,255,0.16)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  heroCity: {
    color: "#F4FBFF",
  },
  heroTemp: {
    color: "#FFFFFF",
    marginTop: 4,
    marginBottom: 2,
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  heroDesc: {
    color: "#E7F8FF",
    textTransform: "capitalize",
    letterSpacing: 0.3,
  },
  chips: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    flexWrap: "wrap",
  },
  chip: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderColor: "rgba(255,255,255,0.35)",
    borderWidth: 1,
  },
  chipText: {
    color: "#F6FCFF",
    fontWeight: "700",
  },
});
