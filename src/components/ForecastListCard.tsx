import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import type { ForecastEntry } from "../types/weather";
import { FrostCard } from "./FrostCard";

type Props = {
  dailyRows: ForecastEntry[];
};

export function ForecastListCard({ dailyRows }: Props) {
  return (
    <FrostCard>
      <Text variant="titleMedium">5-Day Forecast</Text>
      {dailyRows.map((day) => (
        <View key={day.dt} style={styles.forecastRow}>
          <Text style={styles.forecastDay}>
            {new Date(day.dt * 1000).toLocaleDateString(undefined, { weekday: "short" })}
          </Text>
          <Text style={styles.forecastDesc}>{day.description}</Text>
          <Text style={styles.forecastTemp}>{Math.round(day.temp)}°</Text>
        </View>
      ))}
    </FrostCard>
  );
}

const styles = StyleSheet.create({
  forecastRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
  },
  forecastDay: {
    width: 44,
    fontWeight: "700",
    color: "#0C5E78",
  },
  forecastDesc: {
    flex: 1,
    textTransform: "capitalize",
    color: "#27536F",
  },
  forecastTemp: {
    fontWeight: "700",
    color: "#083E55",
  },
});
