// Import komponen React Native
import { View, Text, StyleSheet, ScrollView } from "react-native";
// Import SafeAreaView
import { SafeAreaView } from "react-native-safe-area-context";
// Import data
import { artList } from "../data/art";
// Import component
import CardItem from "../component/CardItem";
// Import warna
import { colors } from "../../assets/theme";
// Komponen Favorite
const Favorite = () => {
  // Contoh data favorit (sementara)
  const favoriteData = artList.slice(0, 3);
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* Judul */}
      <Text style={styles.title}>Favorit Kamu</Text>
      {/* List */}
      <ScrollView contentContainerStyle={styles.list}>
        {favoriteData.map((item) => (
          <CardItem key={item.id} item={item} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen
export default Favorite;
// Style
const styles = StyleSheet.create({
  container: { 
    flex: 1, backgroundColor: 
    colors.background 
  },
  title: {
    fontSize: 22,
    fontFamily: "Serif-Bold",
    color: colors.primary,
    padding: 20,
  },
  list: {
    paddingHorizontal: 20,
    gap: 15,
  },
});