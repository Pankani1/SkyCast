import { ActivityIndicator, Image, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { ForecastListCard } from "../components/ForecastListCard";
import { ForecastMapCard } from "../components/ForecastMapCard";
import { FrostCard } from "../components/FrostCard";
import { Reveal } from "../components/Reveal";
import { ScreenBackdrop } from "../components/ScreenBackdrop";
import { WeatherHero } from "../components/WeatherHero";
import { useWeather } from "../context/WeatherContext";

export default function HomeScreen() {
  const theme = useTheme();
  const { snapshot, loading, refreshing, onRefresh, errorText, dailyRows } = useWeather();

  if (loading && !snapshot) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyMedium" style={styles.loadingText}>
          Preparing weather data...
        </Text>
      </View>
    );
  }

  return (
    <ScreenBackdrop>
      <ScrollView
        style={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.content}
      >
        <Reveal delay={20}>
          <WeatherHero snapshot={snapshot} />
        </Reveal>

        {!!errorText && (
          <Reveal delay={60}>
            <FrostCard style={styles.errorCard}>
              <Text variant="bodyMedium">{errorText}</Text>
            </FrostCard>
          </Reveal>
        )}

        <Reveal delay={90}>
          <ForecastMapCard snapshot={snapshot} />
        </Reveal>
        <Reveal delay={120}>
          <ForecastListCard dailyRows={dailyRows} />
        </Reveal>

        <Reveal delay={150}>
          <FrostCard>
            <Text variant="titleMedium">Air Quality</Text>
            <Text variant="bodyMedium">AQI: {snapshot?.air.qualityIndex ?? "--"} / 5</Text>
            <Text variant="bodyMedium">PM2.5: {Math.round(snapshot?.air.pm2_5 ?? 0)} ug/m3</Text>
            <Text variant="bodyMedium">PM10: {Math.round(snapshot?.air.pm10 ?? 0)} ug/m3</Text>
          </FrostCard>
        </Reveal>

        <Reveal delay={180}>
          <FrostCard>
            <Text variant="titleMedium">Radar Snapshot</Text>
            {snapshot?.radarUrl ? (
              <Image source={{ uri: snapshot.radarUrl }} style={styles.radar} />
            ) : (
              <Text variant="bodySmall">No radar image available yet.</Text>
            )}
          </FrostCard>
        </Reveal>

        <Reveal delay={210}>
          <FrostCard>
            <Text variant="titleMedium">AI Outfit Suggestion</Text>
            <Text variant="bodyMedium">{snapshot?.outfitSuggestion ?? "No suggestion yet."}</Text>
          </FrostCard>
        </Reveal>

        <Reveal delay={240}>
          <FrostCard>
            <Text variant="titleMedium">Widget-ready Summary</Text>
            <Text variant="bodySmall">
              {snapshot
                ? `${snapshot.current.city} ${Math.round(snapshot.current.temp)}°C, ${snapshot.current.description}`
                : "No summary available"}
            </Text>
          </FrostCard>
        </Reveal>
      </ScrollView>
    </ScreenBackdrop>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 8,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 18,
    gap: 16,
    paddingBottom: 40,
  },
  errorCard: {
    backgroundColor: "rgba(255,238,238,0.9)",
    borderColor: "rgba(255,182,182,0.7)",
  },
  radar: {
    width: "100%",
    height: 180,
    borderRadius: 18,
  },
});
