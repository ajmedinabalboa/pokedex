import { Text, View } from "react-native";

export default function PokedexScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8fafc",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "#334155" }}>
        Pokédex
      </Text>
      <Text style={{ marginTop: 10, color: "#64748b" }}>
        Aquí irá la lista de Pokémon
      </Text>
    </View>
  );
}
