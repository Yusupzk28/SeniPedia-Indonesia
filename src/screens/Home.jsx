// Import komponen UI dari React Native
import { View, Text, StyleSheet, ScrollView, TextInput } from "react-native";
// Import SafeAreaView agar tidak tertutup notch
import { SafeAreaView } from "react-native-safe-area-context";
// Import useState untuk state
import { useState } from "react";
// Import icon Search
import { Search } from "lucide-react-native";
// Import warna dari theme
import { colors } from "../../assets/theme";
// Import data
import { categories } from "../data/categories";
import { artList } from "../data/art";
// Import component
import ItemCategory from "../component/ItemCategory";
import ItemHorizontal from "../component/ItemHorizontal";
import ItemVertical from "../component/ItemVertical";
// Komponen Home
const Home = () => {
  // State untuk search
  const [search, setSearch] = useState("");
  // State kategori
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  // Filter data berdasarkan kategori & search
  const filteredData = artList.filter((item) => {
    const matchCategory =
      selectedCategory !== "Semua"
        ? item.category === selectedCategory
        : true;
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* ScrollView agar bisa scroll */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>SeniPedia Indonesia</Text>
          <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        </View>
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
        {/* Featured horizontal */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {artList.map((item) => (
            <ItemHorizontal key={item.id} item={item} />
          ))}
        </ScrollView>
        {/* Category */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item) => (
            <ItemCategory
              key={item.id}
              item={item}
              selected={selectedCategory}
              onPress={() => setSelectedCategory(item.name)}
            />
          ))}
        </ScrollView>
        {/* List vertical */}
        <View style={styles.list}>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <ItemVertical key={item.id} item={item} />
            ))
          ) : (
            <Text style={styles.empty}>Data tidak ditemukan</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen
export default Home;
// Style
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: 
    colors.background 
  },
  header: { 
    padding: 20 
  },
  title: {
    fontSize: 24,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  subtitle: { 
    color: colors.grey 
  },
  searchBox: {
    flexDirection: "row",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 10,
    gap: 10,
  },
  input: { flex: 1 },
  list: {
    padding: 20,
    gap: 15,
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: colors.grey,
  },
});