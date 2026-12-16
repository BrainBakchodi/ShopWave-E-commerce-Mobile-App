import React, { useMemo, useState } from "react";
import {
  Alert, FlatList, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text,
  TextInput, TouchableOpacity, View
} from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { PRODUCTS, Product } from "./src/data/products";
import { useShopStore } from "./src/store/useShopStore";
import { useDeviceTools } from "./src/hooks/useDeviceTools";

type Tab = "Shop" | "Cart" | "Device";

function ProductCard({ product }: { product: Product }) {
  const addToCart = useShopStore((s) => s.addToCart);
  const favorites = useShopStore((s) => s.favorites);
  const toggleFavorite = useShopStore((s) => s.toggleFavorite);
  const favorite = favorites.includes(product.id);
  return (
    <View style={styles.productCard}>
      <View style={[styles.productArt, { backgroundColor: product.color }]}>
        <Text style={styles.productEmoji}>{product.emoji}</Text>
        <TouchableOpacity style={styles.heart} onPress={() => toggleFavorite(product.id)}>
          <Text style={{ fontSize: 19 }}>{favorite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.category}>{product.category.toUpperCase()}</Text>
      <Text style={styles.productName}>{product.name}</Text>
      <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>
      <View style={styles.productBottom}>
        <Text style={styles.price}>₹{product.price.toLocaleString("en-IN")}</Text>
        <TouchableOpacity style={styles.addSmall} onPress={() => addToCart(product)}>
          <Text style={styles.addSmallText}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ShopScreen() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Electronics", "Home", "Fashion", "Accessories"];
  const filtered = useMemo(() => PRODUCTS.filter((p) =>
    (category === "All" || p.category === category) &&
    `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);
  return (
    <>
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>CURATED FOR YOUR DAY</Text>
        <Text style={styles.title}>Find your next{'\n'}favourite thing.</Text>
        <Text style={styles.subtitle}>A sample mobile storefront built with advanced device features.</Text>
      </View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search products..." placeholderTextColor="#9299A9" style={styles.search} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => (
          <TouchableOpacity key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.chipActive]}>
            <Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => <View style={{ flex: 1 }}><ProductCard product={item} /></View>}
        ListEmptyComponent={<Text style={styles.empty}>No products match that search.</Text>}
      />
    </>
  );
}

function CartScreen() {
  const cart = useShopStore((s) => s.cart);
  const changeQuantity = useShopStore((s) => s.changeQuantity);
  const clearCart = useShopStore((s) => s.clearCart);
  const total = useShopStore((s) => s.total());
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
      <Text style={styles.pageTitle}>Your cart</Text>
      <Text style={styles.subtitle}>Review items before placing your demo order.</Text>
      {cart.length === 0 ? (
        <View style={styles.emptyPanel}><Text style={{ fontSize: 38 }}>🛍️</Text><Text style={styles.emptyTitle}>Your cart is empty</Text><Text style={styles.subtitle}>Add something you love from the Shop tab.</Text></View>
      ) : cart.map(({ product, quantity }) => (
        <View key={product.id} style={styles.cartLine}>
          <View style={[styles.cartEmoji, { backgroundColor: product.color }]}><Text style={{ fontSize: 24 }}>{product.emoji}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.price}>₹{product.price.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.quantity}>
            <TouchableOpacity onPress={() => changeQuantity(product.id, -1)}><Text style={styles.quantityButton}>−</Text></TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity onPress={() => changeQuantity(product.id, 1)}><Text style={styles.quantityButton}>+</Text></TouchableOpacity>
          </View>
        </View>
      ))}
      {cart.length > 0 && (
        <View style={styles.totalPanel}>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Subtotal</Text><Text style={styles.totalValue}>₹{total.toLocaleString("en-IN")}</Text></View>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Delivery</Text><Text style={styles.totalValue}>Free</Text></View>
          <View style={styles.totalRow}><Text style={styles.grandLabel}>Total</Text><Text style={styles.grandValue}>₹{total.toLocaleString("en-IN")}</Text></View>
          <TouchableOpacity style={styles.primaryButton} onPress={() => Alert.alert("Demo checkout", "Checkout is a prototype only. No payment has been taken.", [{ text: "OK", onPress: clearCart }])}>
            <Text style={styles.primaryButtonText}>Place demo order</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

function DeviceScreen() {
  const { locationLabel, imageUri, getLocation, choosePhoto, takePhoto, sendNotification } = useDeviceTools();
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.pageTitle}>Device lab</Text>
      <Text style={styles.subtitle}>Try native hardware and operating-system integrations.</Text>
      <View style={styles.deviceCard}>
        <Text style={styles.deviceIcon}>📍</Text>
        <Text style={styles.deviceTitle}>Location coordinates</Text>
        <Text style={styles.deviceDescription}>Request foreground location permission and read approximate GPS coordinates.</Text>
        <Text style={styles.locationValue}>{locationLabel}</Text>
        <TouchableOpacity style={styles.outlineButton} onPress={getLocation}><Text style={styles.outlineButtonText}>Request location</Text></TouchableOpacity>
      </View>
      <View style={styles.deviceCard}>
        <Text style={styles.deviceIcon}>📷</Text>
        <Text style={styles.deviceTitle}>Camera & photo library</Text>
        <Text style={styles.deviceDescription}>Choose an image or take a photo. The selected image URI is held in local screen state.</Text>
        {imageUri ? <Text style={styles.locationValue} numberOfLines={2}>Image selected: {imageUri}</Text> : null}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.outlineButton} onPress={choosePhoto}><Text style={styles.outlineButtonText}>Choose image</Text></TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton} onPress={takePhoto}><Text style={styles.outlineButtonText}>Take photo</Text></TouchableOpacity>
        </View>
      </View>
      <View style={styles.deviceCard}>
        <Text style={styles.deviceIcon}>🔔</Text>
        <Text style={styles.deviceTitle}>Local notifications</Text>
        <Text style={styles.deviceDescription}>Ask for notification permission and schedule a local reminder immediately.</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={sendNotification}><Text style={styles.primaryButtonText}>Send test notification</Text></TouchableOpacity>
      </View>
      <View style={styles.noteBox}><Text style={styles.noteTitle}>Permission principle</Text><Text style={styles.deviceDescription}>Permissions are requested only when a user taps the related feature. If permission is denied, the app explains what happened instead of silently failing.</Text></View>
    </ScrollView>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Shop");
  const count = useShopStore((s) => s.cartCount());
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ExpoStatusBar style="dark" />
      <View style={styles.topbar}>
        <View><Text style={styles.brand}>shopwave</Text><Text style={styles.brandCaption}>SMARTER EVERYDAY SHOPPING</Text></View>
        <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>🛒 {count}</Text></View>
      </View>
      <View style={styles.content}>
        {tab === "Shop" ? <ShopScreen /> : tab === "Cart" ? <CartScreen /> : <DeviceScreen />}
      </View>
      <View style={styles.tabbar}>
        {(["Shop", "Cart", "Device"] as Tab[]).map((item) => (
          <TouchableOpacity key={item} style={styles.tabItem} onPress={() => setTab(item)}>
            <Text style={[styles.tabIcon, tab === item && styles.tabSelected]}>{item === "Shop" ? "⌂" : item === "Cart" ? "🛒" : "⚙"}</Text>
            <Text style={[styles.tabLabel, tab === item && styles.tabSelected]}>{item}{item === "Cart" && count > 0 ? ` (${count})` : ""}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  topbar: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14, backgroundColor: "#FFFFFF", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#ECEEF4" },
  brand: { fontSize: 23, fontWeight: "900", color: "#20243A", letterSpacing: -0.7 },
  brandCaption: { color: "#9299A9", fontSize: 8, fontWeight: "800", letterSpacing: 1.5, marginTop: 1 },
  cartBadge: { backgroundColor: "#F0EDFF", paddingHorizontal: 13, paddingVertical: 9, borderRadius: 14 },
  cartBadgeText: { color: "#6750D8", fontWeight: "800" },
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 16 },
  intro: { marginBottom: 15 },
  eyebrow: { color: "#6750D8", fontSize: 9, fontWeight: "900", letterSpacing: 1.5, marginBottom: 7 },
  title: { fontSize: 29, lineHeight: 34, fontWeight: "900", color: "#20243A", letterSpacing: -0.8 },
  subtitle: { color: "#858D9D", fontSize: 12, lineHeight: 18, marginTop: 5 },
  search: { backgroundColor: "#FFFFFF", borderRadius: 13, borderWidth: 1, borderColor: "#E8EAF1", paddingHorizontal: 14, paddingVertical: 12, color: "#20243A", marginBottom: 11, fontSize: 13 },
  chips: { gap: 7, paddingBottom: 13 },
  chip: { borderWidth: 1, borderColor: "#E2E5EE", paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: "#FFFFFF" },
  chipActive: { backgroundColor: "#6750D8", borderColor: "#6750D8" },
  chipText: { color: "#727B8D", fontSize: 10, fontWeight: "700" },
  chipTextActive: { color: "#FFFFFF" },
  productCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 9, marginBottom: 12, borderWidth: 1, borderColor: "#ECEEF4" },
  productArt: { height: 112, borderRadius: 11, alignItems: "center", justifyContent: "center", position: "relative" },
  productEmoji: { fontSize: 48 },
  heart: { position: "absolute", top: 7, right: 8, backgroundColor: "#FFFFFF", width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  category: { color: "#9AA1B0", fontSize: 8, fontWeight: "900", letterSpacing: 1, marginTop: 10 },
  productName: { color: "#20243A", fontWeight: "800", fontSize: 12, marginTop: 4 },
  productDescription: { color: "#9299A9", fontSize: 9, lineHeight: 13, marginTop: 3, minHeight: 26 },
  productBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 9 },
  price: { color: "#20243A", fontWeight: "900", fontSize: 13 },
  addSmall: { backgroundColor: "#6750D8", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7 },
  addSmallText: { color: "#FFFFFF", fontSize: 10, fontWeight: "800" },
  empty: { textAlign: "center", color: "#858D9D", padding: 30 },
  pageTitle: { color: "#20243A", fontSize: 27, fontWeight: "900", marginTop: 8 },
  emptyPanel: { backgroundColor: "#FFFFFF", borderRadius: 18, alignItems: "center", padding: 30, marginTop: 24 },
  emptyTitle: { color: "#20243A", fontWeight: "900", fontSize: 17, marginTop: 10 },
  cartLine: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, marginTop: 11, gap: 11 },
  cartEmoji: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  quantity: { flexDirection: "row", alignItems: "center", gap: 12 },
  quantityButton: { color: "#6750D8", fontSize: 22, fontWeight: "700" },
  quantityText: { color: "#20243A", fontWeight: "800" },
  totalPanel: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 17, marginTop: 18 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  totalLabel: { color: "#858D9D", fontSize: 12 },
  totalValue: { color: "#20243A", fontWeight: "700", fontSize: 12 },
  grandLabel: { color: "#20243A", fontWeight: "900", fontSize: 15 },
  grandValue: { color: "#6750D8", fontWeight: "900", fontSize: 17 },
  primaryButton: { backgroundColor: "#6750D8", padding: 14, alignItems: "center", borderRadius: 11, marginTop: 8 },
  primaryButtonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 12 },
  deviceCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginTop: 14, borderWidth: 1, borderColor: "#ECEEF4" },
  deviceIcon: { fontSize: 27, marginBottom: 8 },
  deviceTitle: { color: "#20243A", fontWeight: "900", fontSize: 15 },
  deviceDescription: { color: "#858D9D", fontSize: 11, lineHeight: 17, marginTop: 5 },
  locationValue: { color: "#6750D8", fontSize: 11, fontWeight: "800", marginTop: 10 },
  outlineButton: { borderWidth: 1, borderColor: "#D9D3FF", borderRadius: 10, paddingHorizontal: 13, paddingVertical: 10, marginTop: 12, alignItems: "center" },
  outlineButtonText: { color: "#6750D8", fontWeight: "800", fontSize: 11 },
  buttonRow: { flexDirection: "row", gap: 9 },
  noteBox: { backgroundColor: "#F0EDFF", borderRadius: 14, padding: 15, marginTop: 14 },
  noteTitle: { color: "#6750D8", fontWeight: "900", fontSize: 12 },
  tabbar: { flexDirection: "row", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#ECEEF4", paddingTop: 9, paddingBottom: 10 },
  tabItem: { flex: 1, alignItems: "center", gap: 3 },
  tabIcon: { color: "#9AA1B0", fontSize: 18 },
  tabLabel: { color: "#9AA1B0", fontSize: 9, fontWeight: "800" },
  tabSelected: { color: "#6750D8" }
});
