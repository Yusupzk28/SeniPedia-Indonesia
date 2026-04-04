// Mengimpor komponen dari React Native
import { View, Text, StyleSheet, ScrollView, TextInput } from "react-native";
// SafeAreaView digunakan agar tampilan tidak tertutup notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// useState digunakan untuk state management 
import { useState } from "react";
// useFonts untuk load custom font dari expo
import { useFonts } from "expo-font";
// Import icon Search dari lucide-react-native
import { Search } from "lucide-react-native";
// Import warna dan font dari theme
import { colors, fontType } from "./assets/theme";
// Import data kategori
import { categories } from "./src/data/categories";
// Import data list seni
import { artList } from "./src/data/art";
// Import komponen 
import ItemCategory from "./src/component/ItemCategory";
import ItemHorizontal from "./src/component/ItemHorizontal";
import ItemVertical from "./src/component/ItemVertical";
// Komponen utama App
export default function App() {
  // State untuk memastikan font sudah diload
  const [loaded] = useFonts(fontType);
  // State untuk input search
  const [search, setSearch] = useState("");
  // State untuk kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState(null);
  // Jika font belum selesai load, tidak render apapun
  if (!loaded) return null;
  // Data featured (horizontal)
  const featuredData = artList;
  // Filtering data
  const filteredData = artList.filter((item) => {
    // Cek apakah kategori sesuai
    const matchCategory =
      selectedCategory && selectedCategory !== "Semua"
        ? item.category === selectedCategory
        : true;
    // Cek apakah title mengandung text search
    const matchSearch = item.title
      // ubah ke huruf kecil
      .toLowerCase() 
      // bandingkan dengan input user
      .includes(search.toLowerCase()); 
    // Data ditampilkan jika kedua kondisi terpenuhi
    return matchCategory && matchSearch;
  });
  return (
    // SafeAreaView sebagai container utama aplikasi
    <SafeAreaView style={styles.container}>
      {/* ScrollView utama agar bisa scroll ke bawah */}
      <ScrollView>
        {/* Header aplikasi */}
        <View style={styles.header}>
          <Text style={styles.title}>SeniPedia Indonesia</Text>
          <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        </View>
        {/* Search Box */}
        <View style={styles.searchBox}>
          {/* Icon search */}
          <Search size={18} color={colors.grey} />
          {/* Input pencarian */}
          <TextInput
            placeholder="Cari seni..."
            style={styles.input}
            // value dari state
            value={search} 
            // update state saat user mengetik
            onChangeText={setSearch} 
          />
        </View>
        {/* Section Featured (horizontal scroll) */}
        <View style={styles.featuredContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {/* Mapping data ke komponen ItemHorizontal */}
            {featuredData.map((item) => (
              <ItemHorizontal key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>
        {/* Section kategori (horizontal scroll) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* Mapping kategori */}
          {categories.map((item) => (
            <ItemCategory
              key={item.id}
              item={item}
              // kirim state kategori aktif
              selected={selectedCategory} 
              
              onPress={() => setSelectedCategory(item.name)} 
            />
          ))}
        </ScrollView>
        {/* List utama (vertical) */}
        <View style={styles.list}>
          {/* Mapping data hasil filter */}
          {filteredData.map((item) => (
            <ItemVertical key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
// StyleSheet untuk styling aplikasi
const styles = StyleSheet.create({
  // Container utama
  container: {
    flex: 1,
    backgroundColor: colors.background, 
  },
  // Container featured
  featuredContainer: {
    paddingVertical: 20,
  },
  // Header 
  header: {
    padding: 20,
  },
  // Judul utama
  title: {
    fontSize: 24,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  // Subtitle
  subtitle: {
    color: colors.grey,
  },
  // Search box container
  searchBox: {
    flexDirection: "row", 
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 10,
    gap: 10,
    elevation: 3,
  },
  // Input text
  input: {
    flex: 1,
  },
  // List vertical
  list: {
    padding: 20,
    gap: 15,
  },
});