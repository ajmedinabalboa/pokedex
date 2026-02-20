import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Tipo para Pokemon
interface Pokemon {
  id: number;
  name: string;
  type: string;
}

// Datos de ejemplo de Pokemon
const mockPokemon: Pokemon[] = [
  { id: 1, name: "Bulbasaur", type: "Grass/Poison" },
  { id: 2, name: "Ivysaur", type: "Grass/Poison" },
  { id: 3, name: "Venusaur", type: "Grass/Poison" },
  { id: 4, name: "Charmander", type: "Fire" },
  { id: 5, name: "Charmeleon", type: "Fire" },
  { id: 6, name: "Charizard", type: "Fire/Flying" },
  { id: 7, name: "Squirtle", type: "Water" },
  { id: 8, name: "Wartortle", type: "Water" },
  { id: 9, name: "Blastoise", type: "Water" },
];

export default function PokedexScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const navigateToDetails = (pokemonId: number) => {
    router.push(`./${pokemonId}`);
  };

  const renderPokemonCard = ({ item }: { item: Pokemon }) => (
    <TouchableOpacity
      style={{
        backgroundColor: "#fff",
        marginHorizontal: 16,
        marginVertical: 8,
        padding: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
      onPress={() => navigateToDetails(item.id)}
    >
      <View>
        <Text style={{ 
          fontSize: 18, 
          fontWeight: "bold", 
          color: "#1f2937",
          marginBottom: 4,
        }}>
          #{item.id.toString().padStart(3, '0')} {item.name}
        </Text>
        <Text style={{ 
          fontSize: 14, 
          color: "#6b7280",
        }}>
          {item.type}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f8fafc",
        paddingBottom: insets.bottom + 90, // Espacio para el tab bar flotante
        paddingTop: insets.top + 20,
      }}
    >
      <View style={{
        paddingHorizontal: 16,
        paddingBottom: 16,
      }}>
        <Text style={{ 
          fontSize: 32, 
          fontWeight: "bold", 
          color: "#1f2937",
          marginBottom: 8,
        }}>
          Pokédex
        </Text>
        <Text style={{ 
          fontSize: 16, 
          color: "#6b7280",
        }}>
          Descubre todos los Pokémon
        </Text>
      </View>
      
      <FlatList
        data={mockPokemon}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPokemonCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      />
    </View>
  );
}