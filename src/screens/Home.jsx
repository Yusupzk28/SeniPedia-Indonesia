// Import komponen UI dasar dari React Native
import { View, Text, StyleSheet, ScrollView, TextInput } from "react-native";
// Import SafeAreaView agar tampilan aman dari notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Import hook useState untuk manajemen state
import { useState } from "react";
// Import useFonts untuk load custom font
import { useFonts } from "expo-font";
// Import icon Search dari lucide-react-native
import { Search } from "lucide-react-native";
// Import warna dan font dari file theme
import { colors, fontType } from "../../assets/theme";
// Import data kategori
import { categories } from "../data/categories";
// Import data seni
import { artList } from "../data/art";
// Import komponen kategori
import ItemCategory from "../component/ItemCategory";
// Import komponen horizontal (featured)
import ItemHorizontal from "../component/ItemHorizontal";
// Import komponen vertical (list utama)
import ItemVertical from "../component/ItemVertical";
// Komponen Home
const Home = () => {
  // Load font custom
  const [loaded] = useFonts(fontType);
  // State untuk menyimpan input pencarian
  const [search, setSearch] = useState("");
  // State untuk menyimpan kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  // Jika font belum selesai load, tidak render apapun
  if (!loaded) return null;
  // Melakukan filter data berdasarkan kategori dan search
  const filteredData = artList.filter((item) => {
    // Filter berdasarkan kategori
    const matchCategory =
      selectedCategory !== "Semua"
        ? item.category === selectedCategory 
        : true; 
    // Filter berdasarkan input search
    const matchSearch = item.title
	    // ubah ke huruf kecil
      .toLowerCase() 
	    // cocokkan dengan input
      .includes(search.toLowerCase()); 
    // Mengembalikan data yang memenuhi kedua kondisi
    return matchCategory && matchSearch;
  });
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* ScrollView agar konten bisa di-scroll */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          {/* Judul aplikasi */}
          <Text style={styles.title}>SeniPedia Indonesia</Text>
          {/* Subtitle */}
          <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        </View>
        {/* SEARCH */}
        <View style={styles.searchBox}>
          {/* Icon search */}
          <Search size={18} color={colors.grey} />
          {/* Input pencarian */}
          <TextInput
            placeholder="Cari seni..."
            style={styles.input}
		        // nilai dari state
            value={search} 
		        // update state saat diketik
            onChangeText={setSearch} 
          />
        </View>
        {/* FEATURED */}
        <View style={styles.featuredContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {/* Menampilkan semua data sebagai featured */}
            {artList.map((item) => (
              <ItemHorizontal 
			          // key unik
                key={item.id} 
			          // data kategori
                item={item}  
              />
            ))}
          </ScrollView>
        </View>
        {/* CATEGORY */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* Menampilkan kategori */}
          {categories.map((item) => (
            <ItemCategory
		          // key unik
              key={item.id} 
		          // data kategori
              item={item}   
		          // kategori aktif
              selected={selectedCategory} 
		          // ubah kategori
              onPress={() => setSelectedCategory(item.name)} 
            />
          ))}
        </ScrollView>
        {/* LIST */}
        <View style={styles.list}>
          {/* Jika data ada */}
          {filteredData.length > 0 ? (
            // Tampilkan hasil filter
            filteredData.map((item) => (
              <ItemVertical 
			          // key unik
                key={item.id} 
			          // data kategori
                item={item} 
              />
            ))
          ) : (
            // Jika tidak ada hasil
            <Text style={styles.empty}>
              Data tidak ditemukan
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen agar bisa digunakan di file lain
export default Home;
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
  // Search box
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
  // Empty text
  empty: {
    textAlign: "center",
    color: colors.grey,
    marginTop: 20,
  },
});