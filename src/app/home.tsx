import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { CoffeeItem, useCart } from "../context/CartContext";

const COFFEES: CoffeeItem[] = [
  {
    id: "1",
    name: "Caffe Mocha",
    subtitle: "Deep Foam",
    price: 4.53,
    rating: "4.8",
    reviews: "230",
    category: "Machiato",
    description:
      "A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85 ml of fresh milk.",
  },
  {
    id: "2",
    name: "Flat White",
    subtitle: "Espresso",
    price: 3.53,
    rating: "4.8",
    reviews: "180",
    category: "Latte",
    description:
      "Smooth double espresso poured with velvety micro-foam milk for a balanced flavor.",
  },
  {
    id: "3",
    name: "Caramel Macchiato",
    subtitle: "Sweet Foam",
    price: 4.9,
    rating: "4.9",
    reviews: "310",
    category: "Machiato",
    description:
      "Rich espresso layered with steamed milk, vanilla notes, and golden caramel.",
  },
  {
    id: "4",
    name: "Americano",
    subtitle: "Classic Roast",
    price: 2.99,
    rating: "4.6",
    reviews: "142",
    category: "Americano",
    description:
      "Bold espresso shots diluted with hot water for a clean, aromatic cup.",
  },
];

const CATEGORIES = ["All Coffee", "Machiato", "Latte", "Americano"];

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart, cart } = useCart();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Coffee");

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const filteredCoffees = useMemo(() => {
    return COFFEES.filter((item) => {
      const matchesCategory =
        selectedCategory === "All Coffee" || item.category === selectedCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.subtitle.toLowerCase().includes(search.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  return (
    <View style={styles.container}>
      <View style={styles.topDarkSection}>
        <Text style={styles.locationLabel}>Location</Text>
        <Text style={styles.locationValue}>Bilzen, Tanjungbalai</Text>

        <View style={styles.searchRow}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search coffee"
            placeholderTextColor="#989898"
            style={styles.searchInput}
          />
          <TouchableOpacity
            style={styles.cartBadgeBtn}
            onPress={() => router.push("/cart")}
          >
            <Text style={styles.cartBadgeText}>Cart ({totalItems})</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.promoBanner}>
          <View style={styles.promoTag}>
            <Text style={styles.promoTagText}>Promo</Text>
          </View>
          <Text style={styles.promoTitle}>Buy one get one FREE</Text>
        </View>
      </View>

      <View style={styles.categoriesRow}>
        {CATEGORIES.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryChip, active && styles.categoryChipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  active && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filteredCoffees}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/detail",
                params: {
                  id: item.id,
                  name: item.name,
                  subtitle: item.subtitle,
                  price: String(item.price),
                  rating: item.rating,
                  reviews: item.reviews,
                  category: item.category,
                  description: item.description,
                },
              })
            }
          >
            <View style={styles.cardImagePlaceholder}>
              <Text style={styles.ratingText}>★ {item.rating}</Text>
            </View>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1}>
              {item.subtitle}
            </Text>
            <View style={styles.cardFooter}>
              <Text style={styles.cardPrice}>$ {item.price.toFixed(2)}</Text>
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => addToCart(item, "M")}
              >
                <Text style={styles.addBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => router.push("/home")}>
          <Text style={styles.navActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/explore")}>
          <Text style={styles.navItem}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/cart")}>
          <Text style={styles.navItem}>Order ({totalItems})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9F9F9" },
  topDarkSection: { backgroundColor: "#131313", padding: 20, paddingTop: 28 },
  locationLabel: { color: "#A2A2A2", fontSize: 12 },
  locationValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  searchRow: { flexDirection: "row", gap: 10, marginTop: 16 },
  searchInput: {
    flex: 1,
    backgroundColor: "#2A2A2A",
    color: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  cartBadgeBtn: {
    backgroundColor: "#C67C4E",
    borderRadius: 12,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  cartBadgeText: { color: "#FFFFFF", fontWeight: "600", fontSize: 13 },
  promoBanner: {
    backgroundColor: "#2B211B",
    borderRadius: 16,
    padding: 16,
    marginTop: 18,
  },
  promoTag: {
    backgroundColor: "#ED5151",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  promoTagText: { color: "#FFFFFF", fontSize: 11, fontWeight: "600" },
  promoTitle: { color: "#FFFFFF", fontSize: 22, fontWeight: "700" },
  categoriesRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#EDEDED",
  },
  categoryChipActive: { backgroundColor: "#C67C4E" },
  categoryText: { color: "#2F2D2C", fontSize: 13, fontWeight: "500" },
  categoryTextActive: { color: "#FFFFFF", fontWeight: "600" },
  listContent: { paddingHorizontal: 20, paddingBottom: 80 },
  row: { justifyContent: "space-between", gap: 12 },
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginBottom: 14,
  },
  cardImagePlaceholder: {
    height: 110,
    borderRadius: 12,
    backgroundColor: "#EADBC8",
    padding: 8,
    alignItems: "flex-end",
  },
  ratingText: { fontSize: 12, fontWeight: "600", color: "#2F2D2C" },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2F2D2C",
    marginTop: 8,
  },
  cardSubtitle: { fontSize: 12, color: "#9B9B9B", marginTop: 2 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  cardPrice: { fontSize: 16, fontWeight: "700", color: "#2F2D2C" },
  addBtn: {
    backgroundColor: "#C67C4E",
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around"git status
git branch,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EFEFEF",
  },
  navActive: { color: "#C67C4E", fontWeight: "700" },
  navItem: { color: "#8D8D8D", fontWeight: "500" },
});
