import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CitySearchResult } from "../types/weather";
import type { WeatherSnapshot } from "../types/weather";

const SNAPSHOT_KEY = "weather_snapshot_v1";
const COORDS_KEY = "weather_coords_v1";
const FAVORITES_KEY = "weather_favorites_v1";

export async function cacheSnapshot(snapshot: WeatherSnapshot): Promise<void> {
  await AsyncStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshot));
}

export async function getCachedSnapshot(): Promise<WeatherSnapshot | null> {
  const raw = await AsyncStorage.getItem(SNAPSHOT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as WeatherSnapshot;
  } catch {
    return null;
  }
}

export async function saveCoords(latitude: number, longitude: number): Promise<void> {
  await AsyncStorage.setItem(COORDS_KEY, JSON.stringify({ latitude, longitude }));
}

export async function getCachedCoords(): Promise<{ latitude: number; longitude: number } | null> {
  const raw = await AsyncStorage.getItem(COORDS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { latitude: number; longitude: number };
  } catch {
    return null;
  }
}

export async function saveFavorites(cities: CitySearchResult[]): Promise<void> {
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(cities));
}

export async function getFavorites(): Promise<CitySearchResult[]> {
  const raw = await AsyncStorage.getItem(FAVORITES_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CitySearchResult[];
  } catch {
    return [];
  }
}
