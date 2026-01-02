// components/Footer.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>❤️ Love Dose App</Text>
      <Text style={styles.sub}>Made by Manish D@nge</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 20,
    paddingVertical: 15,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  sub: {
    color: "#ffe5ec",
    fontSize: 18,
    marginTop: 4,
  },
});
