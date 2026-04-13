// Import komponen dasar dari React Native
import { View, Text, StyleSheet, ScrollView } from "react-native";
// Import SafeAreaView agar tampilan tidak tertutup notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Import data artList sebagai sumber data
import { artList } from "../data/art";
// Import komponen CardItem untuk menampilkan item favorit
import CardItem from "../component/CardItem";
// Import warna dari file theme
import { colors } from "../../assets/theme";
// Komponen Favorite (tidak menerima props)
const Favorite = () => {
  // Mengambil sebagian data
  const favoriteData = artList.slice(0, 4);
  return (
    // Container utama agar aman dari area layar
    <SafeAreaView style={styles.container}>
      {/* Judul halaman */}
      <Text style={styles.title}>Favorit Kamu</Text>
      {/* ScrollView agar daftar bisa di-scroll */}
      <ScrollView contentContainerStyle={styles.list}>
        {/* Melakukan perulangan data favorit */}
        {favoriteData.map((item) => (
          // Menampilkan setiap item menggunakan komponen CardItem
          <CardItem 
            // key unik untuk setiap item
            key={item.id} 
            // mengirim data item ke CardItem
            item={item}   
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen agar bisa digunakan di file lain
export default Favorite;
// Membuat StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Style untuk judul
  title: {
    fontSize: 22, 
    fontFamily: "Serif-Bold",
    color: colors.primary, 
    padding: 20,
  },
  // Container list
  list: {
    paddingHorizontal: 20, 
    gap: 15, 
  },
});