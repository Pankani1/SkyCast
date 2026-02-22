import type { CitySearchResult, WeatherBundle } from "../types/weather";

const BASE = "https://api.openweathermap.org/data/2.5";
const GEO_BASE = "https://api.openweathermap.org/geo/1.0";

function getApiKey(): string {
  const key = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY?.trim();
  if (!key) {
    throw new Error("Missing EXPO_PUBLIC_OPENWEATHER_API_KEY.");
  }
  if (!/^[a-fA-F0-9]{32}$/.test(key)) {
    throw new Error(
      "Invalid OpenWeather API key format. Expected 32 hexadecimal characters in EXPO_PUBLIC_OPENWEATHER_API_KEY."
    );
  }
  return key;
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE}${path}`);
  if (!response.ok) {
    let detail = "";
    try {
      const body = (await response.json()) as { message?: string };
      detail = body?.message ? `: ${body.message}` : "";
    } catch {
      detail = "";
    }
    throw new Error(`OpenWeather request failed (${response.status})${detail}`);
  }
  return (await response.json()) as T;
}

async function fetchGeoJson<T>(path: string): Promise<T> {
  const response = await fetch(`${GEO_BASE}${path}`);
  if (!response.ok) {
    let detail = "";
    try {
      const body = (await response.json()) as { message?: string };
      detail = body?.message ? `: ${body.message}` : "";
    } catch {
      detail = "";
    }
    throw new Error(`OpenWeather geo request failed (${response.status})${detail}`);
  }
  return (await response.json()) as T;
}

export async function fetchWeatherBundle(lat: number, lon: number): Promise<WeatherBundle> {
  const appId = getApiKey();
  const weatherPath = `/weather?lat=${lat}&lon=${lon}&units=metric&appid=${appId}`;
  const forecastPath = `/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${appId}`;
  const airPath = `/air_pollution?lat=${lat}&lon=${lon}&appid=${appId}`;

  const [weather, forecast, air] = await Promise.all([
    fetchJson<any>(weatherPath),
    fetchJson<any>(forecastPath),
    fetchJson<any>(airPath),
  ]);

  return {
    current: {
      city: weather.name,
      country: weather.sys?.country ?? "",
      latitude: weather.coord?.lat ?? lat,
      longitude: weather.coord?.lon ?? lon,
      temp: weather.main?.temp ?? 0,
      feelsLike: weather.main?.feels_like ?? 0,
      humidity: weather.main?.humidity ?? 0,
      windSpeed: weather.wind?.speed ?? 0,
      description: weather.weather?.[0]?.description ?? "Unknown",
      icon: weather.weather?.[0]?.icon ?? "01d",
      sunrise: weather.sys?.sunrise ?? 0,
      sunset: weather.sys?.sunset ?? 0,
    },
    forecast: (forecast.list ?? []).map((item: any) => ({
      dt: item.dt,
      temp: item.main?.temp ?? 0,
      minTemp: item.main?.temp_min ?? 0,
      maxTemp: item.main?.temp_max ?? 0,
      description: item.weather?.[0]?.description ?? "Unknown",
      icon: item.weather?.[0]?.icon ?? "01d",
      rainChance: (item.pop ?? 0) * 100,
    })),
    air: {
      qualityIndex: air.list?.[0]?.main?.aqi ?? 0,
      pm2_5: air.list?.[0]?.components?.pm2_5 ?? 0,
      pm10: air.list?.[0]?.components?.pm10 ?? 0,
      o3: air.list?.[0]?.components?.o3 ?? 0,
      no2: air.list?.[0]?.components?.no2 ?? 0,
    },
  };
}

export async function searchCities(query: string, limit = 6): Promise<CitySearchResult[]> {
  const appId = getApiKey();
  const path = `/direct?q=${encodeURIComponent(query)}&limit=${limit}&appid=${appId}`;
  const result = await fetchGeoJson<any[]>(path);
  return result.map((item) => ({
    name: item.name,
    state: item.state,
    country: item.country,
    latitude: item.lat,
    longitude: item.lon,
  }));
}
