import { ScrollView, StyleSheet } from "react-native";
import { Button, Text } from "react-native-paper";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import { FrostCard } from "../components/FrostCard";
import { Reveal } from "../components/Reveal";
import { ScreenBackdrop } from "../components/ScreenBackdrop";
import { useWeather } from "../context/WeatherContext";
import type { FavoritesStackParamList } from "../navigation/types";

type FavoriteDetailsRouteProp = RouteProp<FavoritesStackParamList, "FavoriteDetails">;

export default function FavoriteCityDetailScreen() {
  const route = useRoute<FavoriteDetailsRouteProp>();
  const { city } = route.params;
  const { openCity, removeFavorite, cityLabel } = useWeather();

  return (
    <ScreenBackdrop>
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal delay={20}>
          <FrostCard>
            <Text variant="titleLarge">{city.name}</Text>
            <Text variant="bodyMedium">{cityLabel(city)}</Text>
            <Text variant="bodySmall">
              Coordinates: {city.latitude.toFixed(4)}, {city.longitude.toFixed(4)}
            </Text>
          </FrostCard>
        </Reveal>

        <Reveal delay={70}>
          <Button mode="contained" buttonColor="#0C7B93" onPress={() => openCity(city)}>
            Set As Active City
          </Button>
        </Reveal>
        <Reveal delay={120}>
          <Button mode="outlined" textColor="#B43B2D" onPress={() => removeFavorite(city)}>
            Remove From Favorites
          </Button>
        </Reveal>
      </ScrollView>
    </ScreenBackdrop>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 18,
    gap: 16,
    paddingBottom: 40,
  },
});
