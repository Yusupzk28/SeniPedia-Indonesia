// Import React dan hooks yang dibutuhkan
import React, { useState, useRef } from "react";
// Import komponen dasar React Native + Animated
import { View, Text, StyleSheet, TextInput, Animated, Dimensions } from "react-native";
// Import SafeAreaView dan hook untuk ambil safe area (notch)
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// Import icon search
import { Search } from "lucide-react-native";
// Import warna dari theme
import { colors } from "../../assets/theme";
// Import data kategori dan data seni
import { categories } from "../data/categories";
import { artList } from "../data/art";
// Import komponen yang digunakan
import ItemCategory from "../component/ItemCategory";
import ItemHorizontal from "../component/ItemHorizontal";
import ItemVertical from "../component/ItemVertical";
// Ambil lebar layar HP
const { width } = Dimensions.get("window");
// Ukuran card horizontal
const ITEM_WIDTH = 250;
// Jarak antar card
const SPACING = 15;
// Komponen utama Home
const Home = () => {
  // State untuk search
  const [search, setSearch] = useState("");
  // State untuk kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  // Ambil safe area
  const insets = useSafeAreaInsets();
  // Value animasi untuk scroll vertikal
  const scrollY = useRef(new Animated.Value(0)).current;
  // Value animasi untuk scroll horizontal
  const scrollX = useRef(new Animated.Value(0)).current;
  // Tinggi header (dibuat sederhana)
  const HEADER_HEIGHT = 110 + insets.top;
  // Membatasi nilai scroll biar tidak berlebihan
  const diffClampY = Animated.diffClamp(scrollY, 0, HEADER_HEIGHT);
  // Animasi posisi header (naik ke atas)
  const headerY = diffClampY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
  });
  // Filter data berdasarkan kategori dan search
  const filteredData = artList.filter((item) => {
    // Cek kategori
    const matchCategory =
      selectedCategory !== "Semua"
        ? item.category === selectedCategory
        : true;
    // Cek search
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <Animated.View
        style={[
          styles.header,
          {
            // padding atas mengikuti notch HP
            paddingTop: insets.top + 10,
            // animasi geser ke atas
            transform: [{ translateY: headerY }],
          },
        ]}
      >
        {/* Judul aplikasi */}
        <Text style={styles.title}>SeniPedia Indonesia</Text>
        {/* Subtitle */}
        <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        {/* Search box */}
        <View style={styles.searchBox}>
          <Search size={18} color={colors.grey} />
          <TextInput
            placeholder="Cari seni..."
            style={styles.input}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </Animated.View>
      {/* CONTENT */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        // Padding atas supaya tidak ketutup header
        contentContainerStyle={{ paddingTop: HEADER_HEIGHT - 40 }}
        // Ambil nilai scroll untuk animasi
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        {/* HORIZONTAL */}
        <Animated.FlatList
          data={artList}
          horizontal
          showsHorizontalScrollIndicator={false}
          // key unik
          keyExtractor={(item) => item.id.toString()}
          // supaya berhenti di tengah card
          snapToInterval={ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          // padding kiri kanan biar center
          contentContainerStyle={{
            paddingHorizontal: (width - ITEM_WIDTH) / 2,
          }}
          // ambil scroll horizontal
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          // render tiap item
          renderItem={({ item, index }) => {
            // range posisi
            const inputRange = [
              (index - 1) * (ITEM_WIDTH + SPACING),
              index * (ITEM_WIDTH + SPACING),
              (index + 1) * (ITEM_WIDTH + SPACING),
            ];
            // animasi scale
            const scale = scrollX.interpolate({
              inputRange: inputRange,
              outputRange: [0.85, 1, 0.85],
            });
            // animasi opacity
            const opacity = scrollX.interpolate({
              inputRange: inputRange,
              outputRange: [0.5, 1, 0.5],
            });
            return (
              <ItemHorizontal
                item={item}
                style={{
                  width: ITEM_WIDTH,
                  marginRight: SPACING,
                  transform: [{ scale }],
                  opacity,
                }}
              />
            );
          }}
        />
        {/* CATEGORY */}
        <Animated.ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item) => (
            <ItemCategory
              key={item.id}
              item={item}
              selected={selectedCategory}
              onPress={() => setSelectedCategory(item.name)}
            />
          ))}
        </Animated.ScrollView>
        {/* LIST VERTICAL */}
        <View style={styles.list}>
          {filteredData.map((item) => (
            <ItemVertical key={item.id} item={item} />
          ))}
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
};
// Export komponen
export default Home;
// Style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: colors.background,
    zIndex: 10,
  },
  title: {
    fontSize: 22,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  subtitle: {
    color: colors.grey,
  },
  searchBox: {
    flexDirection: "row",
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  input: {
    flex: 1,
  },
  list: {
    padding: 20,
    gap: 10,
  },
});
