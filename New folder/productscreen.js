import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;

  return (
    <View style={{ flex: 1, backgroundColor: "#F8F5F1" }}>
      <ScrollView>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>₹{product.price}  <Text style={styles.old}>₹{product.old_price}</Text></Text>
          <Text style={styles.desc}>Premium build, fashion-forward silhouette, and everyday comfort.</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.wishlist}>
          <Text>♡</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Cart", { product })}
        >
          <Text style={styles.buttonText}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 420 },
  content: { padding: 20 },
  brand: { fontSize: 12, color: "#7D6E68", textTransform: "uppercase" },
  name: { fontSize: 24, fontWeight: "700", color: "#1D1B1A", marginTop: 8 },
  price: { fontSize: 22, color: "#A13D63", fontWeight: "700", marginTop: 12 },
  old: { color: "#9B938C", textDecorationLine: "line-through", fontSize: 16 },
  desc: { fontSize: 15, color: "#4F4743", marginTop: 14, lineHeight: 22 },
  footer: { flexDirection: "row", padding: 16, backgroundColor: "#FFF", gap: 12 },
  wishlist: { width: 56, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: "#EFE8E3" },
  button: { flex: 1, backgroundColor: "#1D1B1A", borderRadius: 14, alignItems: "center", justifyContent: "center" },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "700" }
});