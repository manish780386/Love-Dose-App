import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import GradientBackground from "../components/GradientBackground";
import CustomButton from "../components/CustomButton";
import Footer from "../components/Footer";

export default function InputScreen({ navigation }) {
  const [name, setName] = useState("");
  const [crush, setCrush] = useState("");

  return (
    <GradientBackground>
      <Text style={styles.title}>💘 Love Dose</Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Your Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          placeholder="Crush Name"
          style={styles.input}
          value={crush}
          onChangeText={setCrush}
        />

        <CustomButton
          title="Generate Love 💉"
          onPress={() =>
            navigation.navigate("Templates", { name, crush })
          }
        />
      </View>

      <Footer />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 36,
    color: "#fff",
    fontWeight: "900",
    textAlign: "center",
    marginTop: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 20,
    marginTop: 40,
    elevation: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ffd6e0",
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
  },
});
