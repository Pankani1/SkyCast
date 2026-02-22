import type { CurrentWeather, ForecastEntry } from "../types/weather";

export function buildOutfitSuggestion(current: CurrentWeather, forecast: ForecastEntry[]): string {
  const rainLikely = forecast.slice(0, 4).some((item) => item.rainChance >= 45);
  const windy = current.windSpeed >= 8;

  if (current.temp <= 5) {
    return rainLikely
      ? "Thermal layers, insulated coat, waterproof boots, and gloves."
      : "Thermal layers, insulated coat, scarf, and gloves.";
  }

  if (current.temp <= 15) {
    return rainLikely
      ? "Light sweater, water-resistant jacket, long pants, and closed shoes."
      : "Light sweater or hoodie with long pants and sneakers.";
  }

  if (current.temp <= 26) {
    if (windy) {
      return "Breathable top with a light windbreaker and comfortable pants.";
    }
    return rainLikely
      ? "Breathable shirt, light pants, and a compact umbrella."
      : "T-shirt, light trousers, and sneakers.";
  }

  return rainLikely
    ? "Loose breathable clothing, sandals, and a rain shell for pop-up showers."
    : "Breathable top, shorts, sunglasses, and hydration-friendly footwear.";
}
