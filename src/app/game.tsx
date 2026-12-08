
import { Stack } from "expo-router";
import GameScreen from "../screens/GameScreen";

export default function GameRoute() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <GameScreen />
    </>
  );
}
