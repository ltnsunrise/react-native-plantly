import { View, StyleSheet } from "react-native";
import { theme } from "@/ultils/theme";
import { useRouter } from "expo-router";
import { useUserStore } from "@/store/userStore";
import { PlantlyButton } from "@/components/PlantyButton";

export default function OnboardingScreen() {
  const router = useRouter();
  const toggleHasOnboarded = useUserStore((state) => state.toggleHasOnboarded);

  const handlePress = () => {
    toggleHasOnboarded();
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <PlantlyButton title="Let me in" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colorWhite,
  },
});
