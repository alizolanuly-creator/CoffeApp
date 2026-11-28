import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCart } from "../context/CartContext";

const SIZES: Array<"S" | "M" | "L"> = ["S", "M", "L"];

export default function DetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    name?: string;
    subtitle?: string;
    price?: string;
    rating?: string;
    reviews?: string;
    category?: string;
    description?: string;
  }>();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L">("M");

  const priceNum = Number(params.price ?? 4.53);
  const name = params.name ?? "Caffe Mocha";
  const subtitle = params.subtitle ?? "Deep Foam";
  const rating = params.rating ?? "4.8";
  const reviews = params.reviews ?? "230";
  const description =
    params.description ??
    "A cappuccino is an approximately 150 ml (5 oz) beverage...";

  const handleBuyNow = () => {
    addToCart(
      {
        id: params.id ?? "1",
        name,
        subtitle,
        price: priceNum,
        rating,
        reviews,
        category: params.category ?? "Machiato",
        description,
      },
      selectedSize,
    );
    router.push("/cart");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <View style={{ width: 48 }} />
      </View>

      <View style={styles.imageBox}>
        <Text style={styles.imageLabel}>{name}</Text>
      </View>

      <Text style={styles.title}>{name}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <Text style={styles.rating}>
        ★ {rating} ({reviews})
      </Text>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.description}>{description}</Text>

      <Text style={styles.sectionTitle}>Size</Text>
      <View style={styles.sizesRow}>
        {SIZES.map((size) => {
          const active = size === selectedSize;
          return (
            <TouchableOpacity
              key={size}
              style={[styles.sizeBtn, active && styles.sizeBtnActive]}
              onPress={() => setSelectedSize(size)}
            >
              <Text style={[styles.sizeText, active && styles.sizeTextActive]}>
                {size}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>$ {priceNum.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9F9F9", padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  backText: { fontSize: 15, fontWeight: "600", color: "#2F2D2C" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#2F2D2C" },
  imageBox: {
    height: 180,
    borderRadius: 16,
    backgroundColor: "#E5D3C0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  imageLabel: { fontSize: 18, fontWeight: "700", color: "#2F2D2C" },
  title: { fontSize: 22, fontWeight: "700", color: "#2F2D2C" },
  subtitle: { fontSize: 13, color: "#9B9B9B", marginTop: 4 },
  rating: { fontSize: 14, fontWeight: "600", color: "#2F2D2C", marginTop: 10 },
  divider: { height: 1, backgroundColor: "#EAEAEA", marginVertical: 14 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2F2D2C",
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: "#6E6E6E",
    lineHeight: 20,
    marginBottom: 16,
  },
  sizesRow: { flexDirection: "row", gap: 12, marginBottom: 24 },
  sizeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E3E3",
    alignItems: "center",
  },
  sizeBtnActive: { backgroundColor: "#FFF5EE", borderColor: "#C67C4E" },
  sizeText: { fontSize: 14, fontWeight: "600", color: "#2F2D2C" },
  sizeTextActive: { color: "#C67C4E" },
  footer: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
  },
  priceLabel: { fontSize: 12, color: "#9B9B9B" },
  priceValue: { fontSize: 18, fontWeight: "700", color: "#C67C4E" },
  buyBtn: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 14,
  },
  buyBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});
