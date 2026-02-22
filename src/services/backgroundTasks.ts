import * as BackgroundTask from "expo-background-task";
import Constants from "expo-constants";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import * as TaskManager from "expo-task-manager";
import { cacheSnapshot, getCachedCoords, saveCoords } from "./cache";
import { fetchWeatherBundle } from "./openWeather";
import { getRadarImageUrl } from "../utils/radar";
import { buildOutfitSuggestion } from "../utils/outfit";

const TASK_NAME = "weather-background-refresh";

TaskManager.defineTask(TASK_NAME, async () => {
  try {
    let coords = await getCachedCoords();
    if (!coords) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      coords = { latitude: location.coords.latitude, longitude: location.coords.longitude };
      await saveCoords(coords.latitude, coords.longitude);
    }

    const weather = await fetchWeatherBundle(coords.latitude, coords.longitude);
    const snapshot = {
      ...weather,
      radarUrl: getRadarImageUrl(coords.latitude, coords.longitude),
      outfitSuggestion: buildOutfitSuggestion(weather.current, weather.forecast),
      updatedAt: new Date().toISOString(),
    };

    await cacheSnapshot(snapshot);

    const isExpoGo = Constants.appOwnership === "expo";
    if (!isExpoGo && weather.air.qualityIndex >= 4) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Air quality alert",
          body: "Air quality is poor. Consider reducing time outdoors.",
        },
        trigger: null,
      });
    }

    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function registerBackgroundRefresh(): Promise<void> {
  const status = await BackgroundTask.getStatusAsync();
  if (status === BackgroundTask.BackgroundTaskStatus.Restricted) {
    return;
  }

  const isRegistered = await TaskManager.isTaskRegisteredAsync(TASK_NAME);
  if (isRegistered) return;

  await BackgroundTask.registerTaskAsync(TASK_NAME, {
    minimumInterval: 30,
  });
}
