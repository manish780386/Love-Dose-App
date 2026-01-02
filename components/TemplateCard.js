// components/TemplateCard.js
import React from "react";
import { View, Text, StyleSheet, Share } from "react-native";
import CustomButton from "./CustomButton";

export default function TemplateCard({ text }) {
  const onShare = async () => {
    try {
      await Share.share({ message: text });
    } catch (e) {}
  };

  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>💖</Text>
      <Text style={styles.text}>{text}</Text>
      <CustomButton title="Share ❤️" onPress={onShare} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 25,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
  },
  emoji: {
    fontSize: 38,
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ff4d6d",
    textAlign: "center",
    marginBottom: 15,
  },
});
