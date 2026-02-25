// 1️⃣ Import
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    "PlusJakarta-Regular": require("../../assets/fonts/static/PlusJakartaSans-Regular.ttf"),
    "PlusJakarta-Bold": require("../../assets/fonts/static/PlusJakartaSans-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" color="#fff" />;
  }

  return (
    <LinearGradient colors={["#6a11cb", "#2575fc"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>✨ My First App ✨</Text>
        <Text style={styles.name}>My Name is Dita Liana</Text>
        <Text style={styles.subtitle}>My Experience in Web Dev 🚀</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Mulai</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

// 3️⃣ StyleSheet DILETAKKAN DI SINI (paling bawah)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 15,
    width: "85%",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    color: "#fff",
    fontFamily: "PlusJakarta-Bold",
    marginBottom: 10,
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    color: "#fff",
    fontFamily: "PlusJakarta-Regular",
    alignItems: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#fff",
    fontFamily: "PlusJakarta-Regular",
    marginBottom: 20,
    alignItems: "center",
  },

  button: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#2575fc",
    fontFamily: "PlusJakarta-Bold",
  },
});
