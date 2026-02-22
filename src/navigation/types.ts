import type { CitySearchResult } from "../types/weather";

export type RootTabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  FavoritesTab: undefined;
  SettingsTab: undefined;
};

export type HomeStackParamList = {
  HomeMain: undefined;
};

export type SearchStackParamList = {
  SearchMain: undefined;
  SearchDetails: { city: CitySearchResult };
};

export type FavoritesStackParamList = {
  FavoritesMain: undefined;
  FavoriteDetails: { city: CitySearchResult };
};

export type SettingsStackParamList = {
  SettingsMain: undefined;
};
