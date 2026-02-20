import { Text, View } from "react-native";

export default function FavoritesScreen() {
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
        Favoritos
      </Text>
      <Text style={{ marginTop: 10, color: "#64748b" }}>
        Aquí irán tus Pokémon favoritos
      </Text>
    </View>
  );
}