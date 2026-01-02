import React from "react";
import { ScrollView, Text, View, Share } from "react-native";
import GradientBackground from "../components/GradientBackground";
import TemplateCard from "../components/TemplateCard";
import Footer from "../components/Footer";
import { loveTemplates } from "../utils/templates";

export default function TemplateScreen({ route }) {
  const { name, crush } = route.params;

  const onShare = async (message) => {
    const styledShare = `
💖 LOVE DOSE 💖

👤 Your Name:
${name}

❤️ Crush Name:
${crush}

💌 Message:
"${message}"

✨ Made with Love Dose App
`;

    try {
      await Share.share({ message: styledShare });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={{ padding: 20 }}>

        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 30 }}>
          <Text style={{ color: "#fff", fontSize: 18 }}>
            💕 Love Dose From
          </Text>

          <Text
            style={{
              fontSize: 26,
              fontWeight: "bold",
              color: "#fff",
            }}
          >
            {name}
          </Text>

          <Text style={{ color: "#fff", fontSize: 18, marginTop: 8 }}>
            💖 For
          </Text>

          <Text
            style={{
              fontSize: 30,
              fontWeight: "bold",
              color: "#fff",
              textShadowColor: "#ff4d6d",
              textShadowRadius: 8,
            }}
          >
            {crush} ❤️
          </Text>
        </View>

        {/* Templates */}
        {loveTemplates.map((item, index) => (
          <TemplateCard
            key={index}
            text={item.replace("{crush}", crush)}
            onShare={onShare}
          />
        ))}

        <Footer />
      </ScrollView>
    </GradientBackground>
  );
}
