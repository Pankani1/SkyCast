import { Platform } from "react-native";
import { configureFonts, MD3LightTheme } from "react-native-paper";

const fontFamily = Platform.select({
  ios: "Avenir Next",
  android: "sans-serif-medium",
  default: "System",
});

export const materialTheme = {
  ...MD3LightTheme,
  roundness: 20,
  fonts: configureFonts({
    config: {
      displayLarge: { fontFamily, fontWeight: "700" },
      displayMedium: { fontFamily, fontWeight: "700" },
      displaySmall: { fontFamily, fontWeight: "700" },
      headlineLarge: { fontFamily, fontWeight: "700" },
      headlineMedium: { fontFamily, fontWeight: "700" },
      headlineSmall: { fontFamily, fontWeight: "700" },
      titleLarge: { fontFamily, fontWeight: "700" },
      titleMedium: { fontFamily, fontWeight: "600" },
      titleSmall: { fontFamily, fontWeight: "600" },
      bodyLarge: { fontFamily, fontWeight: "500" },
      bodyMedium: { fontFamily, fontWeight: "500" },
      bodySmall: { fontFamily, fontWeight: "500" },
      labelLarge: { fontFamily, fontWeight: "700" },
      labelMedium: { fontFamily, fontWeight: "700" },
      labelSmall: { fontFamily, fontWeight: "700" },
    },
  }),
  colors: {
    ...MD3LightTheme.colors,
    primary: "#0C7B93",
    secondary: "#146C94",
    tertiary: "#FF6B35",
    background: "#F5FBFF",
    surface: "#FFFFFF",
    surfaceVariant: "#E3F2FF",
    outline: "#BCD9EF",
    onSurface: "#12324A",
    onSurfaceVariant: "#2D5977",
  },
};
