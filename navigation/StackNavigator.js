import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InputScreen from "../screens/InputScreen";
import TemplateScreen from "../screens/TemplateScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Input" component={InputScreen} />
      <Stack.Screen name="Templates" component={TemplateScreen} />
    </Stack.Navigator>
  );
}
