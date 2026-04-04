import { View, Text, StyleSheet, ScrollView, TextInput,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useFonts } from "expo-font";
import { Search } from "lucide-react-native";
import { colors, fontType } from "./assets/theme";
import { categories } from "./src/data/categories";
import { artList } from "./src/data/art";
import ItemCategory from "./src/component/ItemCategory";
import ItemHorizontal from "./src/component/ItemHorizontal";
import ItemVertical from "./src/component/ItemVertical";
export default function App() {
  const [loaded] = useFonts(fontType);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  if (!loaded) return null;
  const featuredData = artList;
  const filteredData = artList.filter((item) => {
    const matchCategory =
      selectedCategory && selectedCategory !== "Semua"
        ? item.category === selectedCategory
        : true;
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>SeniPedia Indonesia</Text>
          <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        </View>
        <View style={styles.searchBox}>
          <Search size={18} color={colors.grey} />
          <TextInput
            placeholder="Cari seni..."
            style={styles.input}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <View style={styles.featuredContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredData.map((item) => (
              <ItemHorizontal key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>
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
        <View style={styles.list}>
          {filteredData.map((item) => (
            <ItemVertical key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
    featuredContainer: {
  paddingVertical: 20,
  },
    header: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  subtitle: {
    color: colors.grey,
  },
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
  input: {
    flex: 1,
  },
  list: {
    padding: 20,
    gap: 15,
  },
});