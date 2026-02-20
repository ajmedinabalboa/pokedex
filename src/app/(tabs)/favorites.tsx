import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8fafc",
        paddingBottom: insets.bottom + 90, // Espacio para el tab bar flotante
        paddingTop: insets.top + 20,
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