function toTile(lat: number, lon: number, zoom: number): { x: number; y: number } {
  const x = Math.floor(((lon + 180) / 360) * Math.pow(2, zoom));
  const y = Math.floor(
    ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) *
      Math.pow(2, zoom)
  );
  return { x, y };
}

export function getRadarImageUrl(lat: number, lon: number, zoom = 6): string {
  const key = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ?? "";
  if (!key) return "";
  const { x, y } = toTile(lat, lon, zoom);
  return `https://tile.openweathermap.org/map/precipitation_new/${zoom}/${x}/${y}.png?appid=${key}`;
}
