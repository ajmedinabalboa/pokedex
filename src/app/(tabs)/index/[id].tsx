import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Datos extendidos de ejemplo
const pokemonDetails = {
  "1": {
    id: 1,
    name: "Bulbasaur",
    type: "Grass/Poison",
    height: "0.7 m",
    weight: "6.9 kg",
    description: "Bulbasaur puede ser visto echándose una siesta bajo el sol. Tiene una semilla en el lomo. Al absorber los rayos solares, la semilla crece progresivamente.",
    abilities: ["Overgrow", "Chlorophyll"],
    stats: {
      hp: 45,
      attack: 49,
      defense: 49,
      speed: 45
    }
  },
  "2": {
    id: 2,
    name: "Ivysaur",
    type: "Grass/Poison", 
    height: "1.0 m",
    weight: "13.0 kg",
    description: "Cuando el bulbo de su lomo se hincha, emite un aroma dulce que indica que está a punto de florecer.",
    abilities: ["Overgrow", "Chlorophyll"],
    stats: {
      hp: 60,
      attack: 62,
      defense: 63,
      speed: 60
    }
  },
  "3": {
    id: 3,
    name: "Venusaur",
    type: "Grass/Poison",
    height: "2.0 m",
    weight: "100.0 kg",
    description: "Su planta florece cuando absorbe energía solar. Permanece en movimiento para buscar luz solar.",
    abilities: ["Overgrow", "Chlorophyll"],
    stats: {
      hp: 80,
      attack: 82,
      defense: 83,
      speed: 80
    }
  },
  // Agregar más Pokémon aquí...
};

export default function PokemonDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const pokemon = pokemonDetails[id as keyof typeof pokemonDetails];
  
  if (!pokemon) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center",
        backgroundColor: "#f8fafc"
      }}>
        <Text style={{ fontSize: 18, color: "#6b7280" }}>
          Pokémon no encontrado
        </Text>
      </View>
    );
  }

  const getTypeColor = (type: string) => {
    const typeColors: { [key: string]: string } = {
      "Grass": "#10b981",
      "Poison": "#8b5cf6",
      "Fire": "#ef4444",
      "Water": "#3b82f6",
      "Flying": "#06b6d4",
    };
    return typeColors[type] || "#6b7280";
  };

  return (
    <ScrollView 
      style={{ 
        flex: 1,
        backgroundColor: "#f8fafc"
      }}
      contentContainerStyle={{
        paddingBottom: insets.bottom + 20,
      }}
    >
      {/* Header con imagen del Pokémon */}
      <View style={{
        backgroundColor: "#3b82f6",
        paddingHorizontal: 20,
        paddingBottom: 40,
        paddingTop: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
      }}>
        <View style={{
          alignItems: "center",
          marginBottom: 20,
        }}>
          {/* Placeholder para imagen del Pokémon */}
          <View style={{
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 16,
          }}>
            <Text style={{ 
              fontSize: 60, 
              color: "#fff",
              opacity: 0.7,
            }}>
              🎯
            </Text>
          </View>
          
          <Text style={{
            fontSize: 32,
            fontWeight: "bold",
            color: "#fff",
            textAlign: "center",
          }}>
            #{pokemon.id.toString().padStart(3, '0')}
          </Text>
          
          <Text style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#fff",
            textAlign: "center",
          }}>
            {pokemon.name}
          </Text>
        </View>
      </View>

      {/* Información detallada */}
      <View style={{ padding: 20 }}>
        
        {/* Tipos */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: 12,
          }}>
            Tipo
          </Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {pokemon.type.split("/").map((type, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: getTypeColor(type),
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 16,
                }}
              >
                <Text style={{
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: 14,
                }}>
                  {type}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Características físicas */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: 12,
          }}>
            Características
          </Text>
          
          <View style={{ 
            flexDirection: "row", 
            justifyContent: "space-around",
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            <View style={{ alignItems: "center" }}>
              <Text style={{ fontSize: 14, color: "#6b7280", marginBottom: 4 }}>
                Altura
              </Text>
              <Text style={{ fontSize: 16, fontWeight: "bold", color: "#1f2937" }}>
                {pokemon.height}
              </Text>
            </View>
            
            <View style={{ alignItems: "center" }}>
              <Text style={{ fontSize: 14, color: "#6b7280", marginBottom: 4 }}>
                Peso
              </Text>
              <Text style={{ fontSize: 16, fontWeight: "bold", color: "#1f2937" }}>
                {pokemon.weight}
              </Text>
            </View>
          </View>
        </View>

        {/* Descripción */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: 12,
          }}>
            Descripción
          </Text>
          
          <View style={{
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            <Text style={{
              fontSize: 16,
              lineHeight: 24,
              color: "#374151",
            }}>
              {pokemon.description}
            </Text>
          </View>
        </View>

        {/* Habilidades */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: 12,
          }}>
            Habilidades
          </Text>
          
          <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
            {pokemon.abilities.map((ability, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#fff",
                  borderWidth: 2,
                  borderColor: "#e5e7eb",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 8,
                }}
              >
                <Text style={{
                  color: "#374151",
                  fontWeight: "600",
                  fontSize: 14,
                }}>
                  {ability}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Estadísticas base */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: 12,
          }}>
            Estadísticas Base
          </Text>
          
          <View style={{
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            {Object.entries(pokemon.stats).map(([stat, value]) => (
              <View key={stat} style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderBottomColor: "#f3f4f6",
              }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#374151",
                  textTransform: "capitalize",
                }}>
                  {stat === "hp" ? "HP" : stat}
                </Text>
                
                <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginLeft: 16 }}>
                  <View style={{
                    flex: 1,
                    height: 8,
                    backgroundColor: "#f3f4f6",
                    borderRadius: 4,
                    marginRight: 8,
                  }}>
                    <View style={{
                      width: `${(value / 100) * 100}%`,
                      height: "100%",
                      backgroundColor: "#3b82f6",
                      borderRadius: 4,
                    }} />
                  </View>
                  
                  <Text style={{
                    fontSize: 14,
                    fontWeight: "bold",
                    color: "#1f2937",
                    minWidth: 30,
                    textAlign: "right",
                  }}>
                    {value}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}