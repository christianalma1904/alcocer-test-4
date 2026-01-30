import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function MathTrapecioScreen() {
  const [Examen, setB] = React.useState("1000");
  const [Colegio, setb] = React.useState("10");

  const ne = Number(Examen || 0);
  const pc = Number(Colegio || 0);

  const prom1000 = React.useMemo(() => {
    return (pc / 10) * 1000;
  }, [pc]);

  const punBase = React.useMemo(() => {
    return (ne / 10) * 1000;
  }, [pc]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Puntaje de admisión</Text>
      <View style={styles.card}>
        <Text style={styles.total}>Promedio Total: {prom1000.toFixed(2)}</Text>
        <Text style={styles.muted}>Cambia los valores y observa el resultado.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 22, fontWeight: "900" },
  subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    marginTop: 12,
  },
  label: { marginTop: 8, color: "#666", fontWeight: "800" },
  input: {
    marginTop: 6,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  total: { fontWeight: "900", fontSize: 20 },
  muted: { color: "#666", fontWeight: "700", marginTop: 6 },
});