import { Text, View, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function Index() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const reset = () => setCount(0);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Text
        style={{
          fontSize: 48,
          fontWeight: "bold",
          marginBottom: 40,
          color: "#333",
        }}
      >
        Brojač: {count}
      </Text>

      <View style={{ flexDirection: "row", gap: 20 }}>
        <TouchableOpacity
          onPress={increment}
          style={{
            backgroundColor: "#4CAF50",
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            Povećaj
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={reset}
          style={{
            backgroundColor: "#f44336",
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            Resetiraj
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
