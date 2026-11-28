import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.heroBox}>
        <Text style={styles.badge}>COFFEE SHOP</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Fall in Love with Coffee in Blissful Delight!
        </Text>
        <Text style={styles.subtitle}>
          Welcome to our cozy coffee corner, where every cup is a delightful for
          you.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050505",
    justifyContent: "space-between",
  },
  heroBox: {
    flex: 1,
    backgroundColor: "#1C1A19",
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    color: "#C67C4E",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 3,
  },
  content: {
    paddingHorizontal: 30,
    paddingBottom: 44,
    paddingTop: 20,
    backgroundColor: "#050505",
  },
  title: {
    fontSize: 32,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 40,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: "#A2A2A2",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 28,
  },
  button: {
    backgroundColor: "#C67C4E",
    height: 58,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
