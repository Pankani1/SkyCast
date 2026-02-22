import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FavoriteCityDetailScreen from "../screens/FavoriteCityDetailScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeScreen from "../screens/HomeScreen";
import SearchDetailsScreen from "../screens/SearchDetailsScreen";
import SearchScreen from "../screens/SearchScreen";
import SettingsScreen from "../screens/SettingsScreen";
import type {
  FavoritesStackParamList,
  HomeStackParamList,
  RootTabParamList,
  SearchStackParamList,
  SettingsStackParamList,
} from "./types";

const Tab = createBottomTabNavigator<RootTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const SearchStack = createNativeStackNavigator<SearchStackParamList>();
const FavoritesStack = createNativeStackNavigator<FavoritesStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

const weatherHeaderOptions = {
  headerShadowVisible: false,
  headerTransparent: false,
  headerTintColor: "#0E4562",
  headerTitleStyle: { fontWeight: "700" as const },
  headerStyle: { backgroundColor: "#EAF7FF" },
};

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={weatherHeaderOptions}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: "Weather" }} />
    </HomeStack.Navigator>
  );
}

function SearchStackScreen() {
  return (
    <SearchStack.Navigator screenOptions={weatherHeaderOptions}>
      <SearchStack.Screen name="SearchMain" component={SearchScreen} options={{ title: "Search Cities" }} />
      <SearchStack.Screen name="SearchDetails" component={SearchDetailsScreen} options={{ title: "City Details" }} />
    </SearchStack.Navigator>
  );
}

function FavoritesStackScreen() {
  return (
    <FavoritesStack.Navigator screenOptions={weatherHeaderOptions}>
      <FavoritesStack.Screen name="FavoritesMain" component={FavoritesScreen} options={{ title: "Favorites" }} />
      <FavoritesStack.Screen
        name="FavoriteDetails"
        component={FavoriteCityDetailScreen}
        options={{ title: "Favorite Details" }}
      />
    </FavoritesStack.Navigator>
  );
}

function SettingsStackScreen() {
  return (
    <SettingsStack.Navigator screenOptions={weatherHeaderOptions}>
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} options={{ title: "Settings" }} />
    </SettingsStack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: { backgroundColor: "transparent" },
        tabBarActiveTintColor: "#0C7B93",
        tabBarInactiveTintColor: "#6B879A",
        tabBarStyle: {
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 14,
          borderRadius: 22,
          height: 68,
          paddingBottom: 10,
          paddingTop: 8,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderTopWidth: 0,
          shadowColor: "#1B4D70",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.18,
          shadowRadius: 18,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontWeight: "700",
          letterSpacing: 0.3,
        },
        tabBarIcon: ({ color, size, focused }) => {
          const iconName: Record<keyof RootTabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
            HomeTab: focused ? "weather-sunny-alert" : "weather-partly-cloudy",
            SearchTab: focused ? "compass" : "compass-outline",
            FavoritesTab: focused ? "heart" : "heart-outline",
            SettingsTab: focused ? "tune-variant" : "tune",
          };
          return <MaterialCommunityIcons name={iconName[route.name]} size={size + 1} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackScreen} options={{ title: "Now" }} />
      <Tab.Screen name="SearchTab" component={SearchStackScreen} options={{ title: "Explore" }} />
      <Tab.Screen name="FavoritesTab" component={FavoritesStackScreen} options={{ title: "Places" }} />
      <Tab.Screen name="SettingsTab" component={SettingsStackScreen} options={{ title: "Control" }} />
    </Tab.Navigator>
  );
}
