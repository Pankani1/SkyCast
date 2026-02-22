import { StyleSheet } from "react-native";
import MapView, { Marker, UrlTile } from "react-native-maps";
import { Text } from "react-native-paper";
import type { WeatherSnapshot } from "../types/weather";
import { FrostCard } from "./FrostCard";

type Props = {
  snapshot: WeatherSnapshot | null;
};

export function ForecastMapCard({ snapshot }: Props) {
  const openWeatherApiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ?? "";

  return (
    <FrostCard>
      <Text variant="titleMedium">Forecast Map</Text>
      {snapshot ? (
        <MapView
          style={styles.map}
          region={{
            latitude: snapshot.current.latitude,
            longitude: snapshot.current.longitude,
            latitudeDelta: 2.5,
            longitudeDelta: 2.5,
          }}
        >
          <Marker
            coordinate={{
              latitude: snapshot.current.latitude,
              longitude: snapshot.current.longitude,
            }}
            title={snapshot.current.city}
            description={`${Math.round(snapshot.current.temp)}°C`}
          />
          {openWeatherApiKey ? (
            <UrlTile
              zIndex={10}
              urlTemplate={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${openWeatherApiKey}`}
              maximumZ={8}
              flipY={false}
            />
          ) : null}
        </MapView>
      ) : (
        <Text variant="bodySmall">Map unavailable without location data.</Text>
      )}
    </FrostCard>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: 220,
    borderRadius: 18,
  },
});
