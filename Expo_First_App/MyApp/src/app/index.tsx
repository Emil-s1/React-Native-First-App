
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.label}>МОЙ ПЕРВЫЙ ПРОЕКТ</Text>
        <Text style={styles.title}>Привет, мир!</Text>
        <Text style={styles.subtitle}>
          Моё первое приложение на React Native и Expo
        </Text>

        <View style={styles.status}>
          <Text style={styles.statusText}>
            ● Приложение запущено
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Возможности приложения
      </Text>

      {[
        ["01", "Простой интерфейс", "Создан с помощью React Native"],
        ["02", "Expo Go", "Работа прямо на смартфоне"],
        ["03", "Кроссплатформенность", "Android и iOS"],
      ].map((item) => (
        <View style={styles.card} key={item[0]}>
          <Text style={styles.number}>{item[0]}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item[1]}</Text>
            <Text style={styles.description}>{item[2]}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.footer}>
        Создано с помощью React Native + Expo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1224",
    padding: 22,
  },
  header: {
    backgroundColor: "#182746",
    padding: 25,
    borderRadius: 22,
    marginTop: 45,
    marginBottom: 30,
  },
  label: {
    color: "#83d5e8",
    fontWeight: "bold",
    fontSize: 12,
  },
  title: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 18,
  },
  subtitle: {
    color: "#c5d0e4",
    fontSize: 15,
    marginTop: 12,
    lineHeight: 23,
  },
  status: {
    backgroundColor: "#203d4b",
    padding: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 22,
  },
  statusText: {
    color: "#a9f0d1",
    fontWeight: "bold",
  },
  sectionTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 18,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#18233b",
    padding: 20,
    borderRadius: 17,
    marginBottom: 13,
  },
  number: {
    color: "#83d5e8",
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 18,
  },
  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    color: "#b7c3d8",
    marginTop: 7,
    fontSize: 13,
  },
  footer: {
    color: "#83d5e8",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 40,
  },
});
