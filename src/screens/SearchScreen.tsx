import { ScrollView, StyleSheet, View } from "react-native";
import { Button, IconButton, Searchbar, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FrostCard } from "../components/FrostCard";
import { Reveal } from "../components/Reveal";
import { ScreenBackdrop } from "../components/ScreenBackdrop";
import { useWeather } from "../context/WeatherContext";
import type { SearchStackParamList } from "../navigation/types";

export default function SearchScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SearchStackParamList>>();
  const { searchText, setSearchText, searching, onSearch, searchResults, addFavorite, cityLabel } = useWeather();

  return (
    <ScreenBackdrop>
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal delay={20}>
          <FrostCard>
            <Text variant="titleMedium">City Search</Text>
            <View style={styles.searchRow}>
              <Searchbar
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search city (e.g., Miami)"
                style={styles.searchInput}
                onSubmitEditing={onSearch}
                inputStyle={styles.searchInputText}
              />
              <Button mode="contained" onPress={onSearch} loading={searching} buttonColor="#0C7B93">
                Find
              </Button>
            </View>
          </FrostCard>
        </Reveal>

        <Reveal delay={80}>
          <FrostCard>
            <Text variant="titleMedium">Results</Text>
            {!searchResults.length ? <Text variant="bodySmall">No results yet. Search a city above.</Text> : null}
            {searchResults.map((city) => (
              <View key={`${city.name}-${city.latitude}-${city.longitude}`} style={styles.searchResultRow}>
                <Button
                  onPress={() => navigation.navigate("SearchDetails", { city })}
                  compact
                  labelStyle={styles.cityLabel}
                >
                  {cityLabel(city)}
                </Button>
                <IconButton icon="heart-plus-outline" iconColor="#FF6B35" onPress={() => addFavorite(city)} />
              </View>
            ))}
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
  searchRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  searchInputText: {
    color: "#1E4A66",
  },
  searchResultRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cityLabel: {
    color: "#145170",
    textAlign: "left",
  },
});
