import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Constants from "expo-constants";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import {
  cacheSnapshot,
  getCachedCoords,
  getCachedSnapshot,
  getFavorites,
  saveCoords,
  saveFavorites,
} from "../services/cache";
import { registerBackgroundRefresh } from "../services/backgroundTasks";
import { fetchWeatherBundle, searchCities } from "../services/openWeather";
import { buildDemoSnapshot } from "../services/demoWeather";
import type { CitySearchResult, ForecastEntry, WeatherSnapshot } from "../types/weather";
import { buildOutfitSuggestion } from "../utils/outfit";
import { getRadarImageUrl } from "../utils/radar";

type WeatherContextValue = {
  snapshot: WeatherSnapshot | null;
  loading: boolean;
  refreshing: boolean;
  errorText: string | null;
  searchText: string;
  setSearchText: (value: string) => void;
  searching: boolean;
  searchResults: CitySearchResult[];
  favorites: CitySearchResult[];
  dailyRows: ForecastEntry[];
  onRefresh: () => Promise<void>;
  onSearch: () => Promise<void>;
  openCity: (city: CitySearchResult) => Promise<void>;
  addFavorite: (city: CitySearchResult) => Promise<void>;
  removeFavorite: (city: CitySearchResult) => Promise<void>;
  cityLabel: (city: CitySearchResult) => string;
};

const WeatherContext = createContext<WeatherContextValue | undefined>(undefined);

function cityLabel(city: CitySearchResult): string {
  return `${city.name}${city.state ? `, ${city.state}` : ""}, ${city.country}`;
}

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState<CitySearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [favorites, setFavorites] = useState<CitySearchResult[]>([]);

  const hydrateFromCache = useCallback(async () => {
    const [cachedSnapshot, cachedFavorites] = await Promise.all([getCachedSnapshot(), getFavorites()]);
    if (cachedSnapshot) setSnapshot(cachedSnapshot);
    setFavorites(cachedFavorites);
  }, []);

  const requestPermissions = useCallback(async () => {
    const locationPerm = await Location.requestForegroundPermissionsAsync();
    if (locationPerm.status !== "granted") {
      throw new Error("Location permission was denied.");
    }
    const isExpoGo = Constants.appOwnership === "expo";
    if (!isExpoGo) {
      await Notifications.requestPermissionsAsync();
    }
  }, []);

  const refreshWeather = useCallback(async (forcedCoords?: { latitude: number; longitude: number }) => {
    try {
      setErrorText(null);
      const currentCoords = forcedCoords ?? (await getCachedCoords());
      const location =
        currentCoords ??
        (await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        })).coords;

      await saveCoords(location.latitude, location.longitude);
      const bundle = await fetchWeatherBundle(location.latitude, location.longitude);

      const updated: WeatherSnapshot = {
        ...bundle,
        radarUrl: getRadarImageUrl(location.latitude, location.longitude),
        outfitSuggestion: buildOutfitSuggestion(bundle.current, bundle.forecast),
        updatedAt: new Date().toISOString(),
      };

      setSnapshot(updated);
      await cacheSnapshot(updated);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not refresh weather.";
      const isActivationIssue =
        message.includes("401") ||
        message.toLowerCase().includes("invalid api key") ||
        message.toLowerCase().includes("missing ex")
        || message.toLowerCase().includes("format");

      if (!snapshot && isActivationIssue) {
        const fallback = buildDemoSnapshot();
        setSnapshot(fallback);
        await cacheSnapshot(fallback);
        setErrorText("Using demo weather while your OpenWeather key is activating. Pull to refresh later.");
        return;
      }
      setErrorText(message);
    }
  }, [snapshot]);

  useEffect(() => {
    async function bootstrap() {
      setLoading(true);
      try {
        await hydrateFromCache();
        await requestPermissions();
        await refreshWeather();
        await registerBackgroundRefresh();
      } finally {
        setLoading(false);
      }
    }

    bootstrap().catch((error) => {
      const message = error instanceof Error ? error.message : "Initialization failed.";
      setErrorText(message);
      setLoading(false);
    });
  }, [hydrateFromCache, refreshWeather, requestPermissions]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshWeather();
    setRefreshing(false);
  }, [refreshWeather]);

  const onSearch = useCallback(async () => {
    if (!searchText.trim()) return;
    setSearching(true);
    try {
      const result = await searchCities(searchText.trim());
      setSearchResults(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : "City search failed.";
      setErrorText(message);
    } finally {
      setSearching(false);
    }
  }, [searchText]);

  const openCity = useCallback(
    async (city: CitySearchResult) => {
      setSearchResults([]);
      setSearchText(cityLabel(city));
      await refreshWeather({ latitude: city.latitude, longitude: city.longitude });
    },
    [refreshWeather]
  );

  const addFavorite = useCallback(
    async (city: CitySearchResult) => {
      const exists = favorites.some(
        (item) =>
          item.name === city.name &&
          item.country === city.country &&
          Math.abs(item.latitude - city.latitude) < 0.001 &&
          Math.abs(item.longitude - city.longitude) < 0.001
      );
      if (exists) return;
      const next = [city, ...favorites].slice(0, 10);
      setFavorites(next);
      await saveFavorites(next);
    },
    [favorites]
  );

  const removeFavorite = useCallback(
    async (city: CitySearchResult) => {
      const next = favorites.filter(
        (item) =>
          !(
            item.name === city.name &&
            item.country === city.country &&
            Math.abs(item.latitude - city.latitude) < 0.001 &&
            Math.abs(item.longitude - city.longitude) < 0.001
          )
      );
      setFavorites(next);
      await saveFavorites(next);
    },
    [favorites]
  );

  const dailyRows = useMemo(() => {
    if (!snapshot) return [];
    const byDay = new Map<string, ForecastEntry>();
    snapshot.forecast.forEach((item) => {
      const dayKey = new Date(item.dt * 1000).toDateString();
      if (!byDay.has(dayKey) && new Date(item.dt * 1000).getHours() >= 12) {
        byDay.set(dayKey, item);
      }
    });
    return Array.from(byDay.values()).slice(0, 5);
  }, [snapshot]);

  const value = useMemo(
    () => ({
      snapshot,
      loading,
      refreshing,
      errorText,
      searchText,
      setSearchText,
      searching,
      searchResults,
      favorites,
      dailyRows,
      onRefresh,
      onSearch,
      openCity,
      addFavorite,
      removeFavorite,
      cityLabel,
    }),
    [
      snapshot,
      loading,
      refreshing,
      errorText,
      searchText,
      searching,
      searchResults,
      favorites,
      dailyRows,
      onRefresh,
      onSearch,
      openCity,
      addFavorite,
      removeFavorite,
    ]
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error("useWeather must be used within WeatherProvider.");
  }
  return context;
}
