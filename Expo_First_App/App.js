import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const features = [
  { number: "01", title: "Простой интерфейс", text: "Экран создан с помощью компонентов React Native." },
  { number: "02", title: "Работа на телефоне", text: "Приложение можно открыть через Expo Go." },
  { number: "03", title: "Кроссплатформенность", text: "Один проект подходит для Android и iOS." },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>МОЙ ПЕРВЫЙ ПРОЕКТ</Text>
          <Text style={styles.heading}>Привет, мир!</Text>
          <Text style={styles.subtitle}>
            Моё первое мобильное приложение на React Native и Expo.
          </Text>
          <View style={styles.pill}>
            <View style={styles.dot} />
            <Text style={styles.pillText}>Приложение запущено</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Что умеет приложение</Text>
        {features.map((item) => (
          <View key={item.number} style={styles.card}>
            <Text style={styles.number}>{item.number}</Text>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.text}</Text>
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>React Native + Expo</Text>
          <Text style={styles.footerText}>Создано в рамках домашнего задания</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0b1224" },
  container: { flexGrow: 1, padding: 24, paddingTop: 42 },
  header: {
    backgroundColor: "#182746",
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#30466e",
  },
  eyebrow: { color: "#83d5e8", fontSize: 11, fontWeight: "800", letterSpacing: 2 },
  heading: { color: "#ffffff", fontSize: 34, fontWeight: "800", marginTop: 14 },
  subtitle: { color: "#c5d0e4", fontSize: 15, lineHeight: 23, marginTop: 10 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#203d4b",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
    marginTop: 22,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#65dfad", marginRight: 8 },
  pillText: { color: "#a9f0d1", fontWeight: "700", fontSize: 12 },
  sectionTitle: { color: "#ffffff", fontSize: 21, fontWeight: "800", marginBottom: 14 },
  card: {
    flexDirection: "row",
    backgroundColor: "#151f36",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#2b3b5b",
    padding: 18,
    marginBottom: 12,
  },
  number: { color: "#83d5e8", fontSize: 18, fontWeight: "900", marginRight: 16 },
  cardText: { flex: 1 },
  cardTitle: { color: "#ffffff", fontSize: 16, fontWeight: "800", marginBottom: 6 },
  cardDescription: { color: "#b7c3d8", fontSize: 13, lineHeight: 20 },
  footer: { alignItems: "center", marginTop: 26, paddingVertical: 22 },
  footerTitle: { color: "#83d5e8", fontSize: 14, fontWeight: "800" },
  footerText: { color: "#8290aa", fontSize: 12, marginTop: 6 },
});
