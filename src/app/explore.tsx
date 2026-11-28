import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Specialties</Text>
      <Text style={styles.subtitle}>
        Freshly roasted coffee beans, seasonal syrups, and special barista
        picks.
      </Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.push("/home")}>
        <Text style={styles.btnText}>Back to Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
    padding: 24,
    justifyContent: "center",
  },
  title: { fontSize: 24, fontWeight: "700", color: "#2F2D2C", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#6E6E6E", marginBottom: 24 },
  btn: {
    backgroundColor: "#C67C4E",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  btnText: { color: "#FFFFFF", fontWeight: "600", fontSize: 15 },
});
