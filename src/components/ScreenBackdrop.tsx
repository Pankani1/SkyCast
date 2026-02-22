import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export function ScreenBackdrop({ children }: { children: ReactNode }) {
  return (
    <View style={styles.page}>
      <LinearGradient colors={["#DFF4FF", "#E8FFF9", "#FFF2E8"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={styles.orbOne} />
      <View style={styles.orbTwo} />
      <View style={styles.orbThree} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  orbOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(102,194,255,0.24)",
    top: -50,
    left: -30,
  },
  orbTwo: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(255,160,122,0.18)",
    right: -90,
    top: 120,
  },
  orbThree: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(90,180,140,0.15)",
    left: 40,
    bottom: 80,
  },
});
