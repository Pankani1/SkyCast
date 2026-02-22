import type { WeatherSnapshot } from "../types/weather";

export function buildDemoSnapshot(
  latitude = 6.5244,
  longitude = 3.3792,
  city = "Demo City"
): WeatherSnapshot {
  const now = Math.floor(Date.now() / 1000);
  const forecast = [1, 2, 3, 4, 5].map((day, index) => ({
    dt: now + day * 86400,
    temp: 24 + index,
    minTemp: 20 + index,
    maxTemp: 28 + index,
    description: ["clear sky", "few clouds", "scattered clouds", "light rain", "broken clouds"][index],
    icon: ["01d", "02d", "03d", "10d", "04d"][index],
    rainChance: [5, 10, 22, 65, 30][index],
  }));

  return {
    current: {
      city,
      country: "NG",
      latitude,
      longitude,
      temp: 27,
      feelsLike: 29,
      humidity: 72,
      windSpeed: 4.2,
      description: "partly cloudy",
      icon: "03d",
      sunrise: now - 18000,
      sunset: now + 18000,
    },
    forecast,
    air: {
      qualityIndex: 2,
      pm2_5: 18,
      pm10: 25,
      o3: 45,
      no2: 20,
    },
    radarUrl: "",
    outfitSuggestion: "Light breathable shirt, trousers, and a compact umbrella for quick showers.",
    updatedAt: new Date().toISOString(),
  };
}
