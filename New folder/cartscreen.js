import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function CartScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Bag</Text>

      <View style={styles.card}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.price}>₹{product.price}</Text>
        </View>
      </View>

      <View style={styles.summary}>
        <Text style={styles.row}>Subtotal: ₹{product.price}</Text>
        <Text style={styles.row}>Shipping: Free</Text>
        <Text style={styles.total}>Total: ₹{product.price}</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue to Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5F1", padding: 18, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: "700", color: "#1D1B1A", marginBottom: 20 },
  card: { flexDirection: "row", backgroundColor: "#FFF", borderRadius: 18, padding: 12, marginBottom: 20 },
  image: { width: 90, height: 110, borderRadius: 12, marginRight: 12 },
  name: { fontSize: 16, fontWeight: "600", color: "#1D1B1A" },
  brand: { fontSize: 13, color: "#7D6E68", marginTop: 4 },
  price: { fontSize: 18, color: "#A13D63", fontWeight: "700", marginTop: 8 },
  summary: { backgroundColor: "#FFF", borderRadius: 18, padding: 16, marginBottom: 20 },
  row: { fontSize: 15, color: "#4F4743", marginBottom: 8 },
  total: { fontSize: 18, fontWeight: "700", color: "#1D1B1A", marginTop: 8 },
  button: { backgroundColor: "#1D1B1A", padding: 16, borderRadius: 16, alignItems: "center" },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "700" }
});