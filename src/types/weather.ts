export type ForecastEntry = {
  dt: number;
  temp: number;
  minTemp: number;
  maxTemp: number;
  description: string;
  icon: string;
  rainChance: number;
};

export type CurrentWeather = {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
};

export type AirQuality = {
  qualityIndex: number;
  pm2_5: number;
  pm10: number;
  o3: number;
  no2: number;
};

export type WeatherBundle = {
  current: CurrentWeather;
  forecast: ForecastEntry[];
  air: AirQuality;
};

export type WeatherSnapshot = WeatherBundle & {
  radarUrl: string;
  outfitSuggestion: string;
  updatedAt: string;
};

export type CitySearchResult = {
  name: string;
  state?: string;
  country: string;
  latitude: number;
  longitude: number;
};
