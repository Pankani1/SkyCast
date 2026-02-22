import { Alert, ScrollView, StyleSheet } from "react-native";
import { Button, Text } from "react-native-paper";
import { FrostCard } from "../components/FrostCard";
import { Reveal } from "../components/Reveal";
import { ScreenBackdrop } from "../components/ScreenBackdrop";
import { useWeather } from "../context/WeatherContext";

export default function SettingsScreen() {
  const { onRefresh, snapshot } = useWeather();

  return (
    <ScreenBackdrop>
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal delay={20}>
          <FrostCard>
            <Text variant="titleMedium">App Settings</Text>
            <Text variant="bodySmall">
              Background refresh and alerting are enabled. Manual refresh is available below.
            </Text>
            <Button mode="contained" onPress={onRefresh} buttonColor="#0C7B93">
              Refresh Weather Now
            </Button>
          </FrostCard>
        </Reveal>

        <Reveal delay={70}>
          <FrostCard>
            <Text variant="titleMedium">About Current Data</Text>
            <Text variant="bodySmall">
              Last update:{" "}
              {snapshot?.updatedAt ? new Date(snapshot.updatedAt).toLocaleString() : "No update timestamp available"}
            </Text>
          </FrostCard>
        </Reveal>

        <Reveal delay={120}>
          <Button
            mode="outlined"
            textColor="#145170"
            onPress={() => Alert.alert("Tip", "Use Search to pick a city, then save it in Favorites for quick access.")}
          >
            Show Usage Tip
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
