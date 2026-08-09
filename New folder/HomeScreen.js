import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, TextInput, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>VELORA</Text>
      <TextInput placeholder="Search premium fashion" style={styles.search} />
      <Text style={styles.heading}>Trending Now</Text>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Product", { product: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.brand}>{item.brand}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5F1", padding: 16, paddingTop: 60 },
  logo: { fontSize: 28, fontWeight: "700", color: "#1D1B1A", marginBottom: 14 },
  search: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 14, marginBottom: 18 },
  heading: { fontSize: 22, fontWeight: "600", marginBottom: 14, color: "#1D1B1A" },
  card: { width: "48%", marginBottom: 18 },
  image: { width: "100%", height: 210, borderRadius: 18, marginBottom: 10 },
  brand: { color: "#7D6E68", fontSize: 12, textTransform: "uppercase" },
  name: { color: "#1D1B1A", fontSize: 15, marginTop: 4 },
  price: { color: "#A13D63", fontSize: 16, fontWeight: "700", marginTop: 6 }
});