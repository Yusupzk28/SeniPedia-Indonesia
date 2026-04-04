// Mengimpor komponen dari React Native
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// Mengimpor object colors dari file theme
import { colors } from "../../assets/theme";
// Komponen ItemCategory
const ItemCategory = ({ item, selected, onPress }) => {
  return (
    // TouchableOpacity digunakan agar komponen bisa ditekan
    <TouchableOpacity onPress={onPress}>
      {/*View sebagai container utama kategori*/}
      <View
        style={[
          styles.container,
          {
            // Kondisi: jika kategori ini sedang dipilih
            backgroundColor:
              selected === item.name ? colors.primary : colors.secondary,
          },
        ]}
      >
        {/* Text untuk menampilkan nama kategori*/}
        <Text style={styles.text}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );
};
// Export komponen agar bisa digunakan di file lain
export default ItemCategory;
// StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container kategori 
  container: {
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 20,
  },
  // Style untuk teks kategori
  text: {
    color: "black",
    fontWeight: "bold",
  },
});