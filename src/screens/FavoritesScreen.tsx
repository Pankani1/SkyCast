import { ScrollView, StyleSheet, View } from "react-native";
import { Chip, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FrostCard } from "../components/FrostCard";
import { Reveal } from "../components/Reveal";
import { ScreenBackdrop } from "../components/ScreenBackdrop";
import { useWeather } from "../context/WeatherContext";
import type { FavoritesStackParamList } from "../navigation/types";

export default function FavoritesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<FavoritesStackParamList>>();
  const { favorites, removeFavorite, snapshot } = useWeather();

  return (
    <ScreenBackdrop>
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal delay={20}>
          <FrostCard>
            <Text variant="titleMedium">Saved Cities</Text>
            {!favorites.length ? <Text variant="bodySmall">No saved cities yet.</Text> : null}
            <View style={styles.favoriteChips}>
              {favorites.map((city) => (
                <Chip
                  key={`${city.name}-${city.latitude}-${city.longitude}`}
                  onPress={() => navigation.navigate("FavoriteDetails", { city })}
                  onClose={() => removeFavorite(city)}
                  style={styles.favoriteChip}
                  textStyle={styles.favoriteChipText}
                >
                  {city.name}
                </Chip>
              ))}
            </View>
          </FrostCard>
        </Reveal>

        <Reveal delay={70}>
          <FrostCard>
            <Text variant="titleMedium">Current Selected City</Text>
            <Text variant="bodySmall">
              {snapshot
                ? `${snapshot.current.city}, ${snapshot.current.country} - ${Math.round(snapshot.current.temp)}°C`
                : "No active city selected."}
            </Text>
          </FrostCard>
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
  favoriteChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  favoriteChip: {
    marginRight: 4,
    marginBottom: 4,
    backgroundColor: "rgba(12,123,147,0.14)",
    borderColor: "rgba(12,123,147,0.32)",
    borderWidth: 1,
  },
  favoriteChipText: {
    color: "#145170",
    fontWeight: "700",
  },
});
