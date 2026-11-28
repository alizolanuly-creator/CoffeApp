import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const { cart, updateQuantity, clearCart } = useCart();
  const [mode, setMode] = useState<"Deliver" | "Pick Up">("Deliver");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const itemsTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = mode === "Deliver" && cart.length > 0 ? 1.0 : 0;
  const grandTotal = itemsTotal + deliveryFee;

  const handleOrder = () => {
    clearCart();
    setOrderPlaced(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order</Text>
        <View style={{ width: 48 }} />
      </View>

      <View style={styles.modeSwitch}>
        {(["Deliver", "Pick Up"] as const).map((item) => {
          const active = mode === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.modeBtn, active && styles.modeBtnActive]}
              onPress={() => setMode(item)}
            >
              <Text style={[styles.modeText, active && styles.modeTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <Text style={styles.addressTitle}>Jl. Kpg Sutoyo</Text>
        <Text style={styles.addressSub}>
          Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.
        </Text>
      </View>

      <View style={styles.box}>
        {cart.length === 0 ? (
          <Text style={styles.emptyText}>
            {orderPlaced
              ? "Order placed! Your coffee is being prepared."
              : "Cart is empty."}
          </Text>
        ) : (
          cart.map((item) => (
            <View key={`${item.id}-${item.size}`} style={styles.cartRow}>
              <View>
                <Text style={styles.itemName}>
                  {item.name} ({item.size})
                </Text>
                <Text style={styles.itemSub}>{item.subtitle}</Text>
              </View>
              <View style={styles.qtyControls}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.size, -1)}
                >
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyValue}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.size, 1)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price</Text>
          <Text style={styles.summaryValue}>$ {itemsTotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>$ {deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Payment</Text>
          <Text style={styles.summaryTotal}>$ {grandTotal.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.orderBtn} onPress={handleOrder}>
        <Text style={styles.orderBtnText}>Order</Text>
      </TouchableOpacity>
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
  modeSwitch: {
    flexDirection: "row",
    backgroundColor: "#EDEDED",
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  modeBtnActive: { backgroundColor: "#C67C4E" },
  modeText: { fontWeight: "600", color: "#2F2D2C" },
  modeTextActive: { color: "#FFFFFF" },
  box: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2F2D2C",
    marginBottom: 6,
  },
  addressTitle: { fontSize: 14, fontWeight: "600", color: "#2F2D2C" },
  addressSub: { fontSize: 12, color: "#8D8D8D", marginTop: 2 },
  emptyText: { fontSize: 14, color: "#6E6E6E" },
  cartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  itemName: { fontSize: 15, fontWeight: "600", color: "#2F2D2C" },
  itemSub: { fontSize: 12, color: "#9B9B9B" },
  qtyControls: { flexDirection: "row", alignItems: "center", gap: 10 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#F2F2F2",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnText: { fontSize: 16, fontWeight: "700", color: "#2F2D2C" },
  qtyValue: { fontSize: 14, fontWeight: "700", color: "#2F2D2C" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  summaryLabel: { fontSize: 14, color: "#6E6E6E" },
  summaryValue: { fontSize: 14, fontWeight: "600", color: "#2F2D2C" },
  summaryTotal: { fontSize: 15, fontWeight: "700", color: "#C67C4E" },
  orderBtn: {
    marginTop: "auto",
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  orderBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
