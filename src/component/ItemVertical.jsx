// Mengimpor komponen dari React Native
import { View, Text, ImageBackground, StyleSheet } from "react-native";
// Mengimpor warna dari file theme
import { colors } from "../../assets/theme";

// Komponen ItemVertical untuk menampilkan item dalam bentuk vertikal
const ItemVertical = ({ item }) => {
  return (
    // Container utama item
    <View style={styles.container}>
      {/*Untuk menampilkan gambar sebagai background*/}
      <ImageBackground
        // ukuran container gambar                                                                                                                                                                                                                                                                                                                                                                                                     
        style={styles.image} 
        // style khusus gambar
        imageStyle={styles.imageRadius}
        // mengambil gambar dari internet
        source={{ uri: item.image }} 
      >
        {/*Untuk menampilkan teks di atas gambar*/}
        <View style={styles.overlay}>
          {/*Untuk menampilkan judul item*/}
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </ImageBackground>
    </View>
  );
};
// Export komponen agar bisa digunakan di file lain
export default ItemVertical;
// StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama item vertical
  container: {
    height: 140,
  },
  // Style untuk ImageBackground
  image: {
    height: "100%",
  },
  // Style khusus gambar agar sudut melengkung
  imageRadius: {
    borderRadius: 12,
  },
  // Overlay untuk teks di atas gambar
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 10,
  },
  // Style untuk judul
  title: {
    color: colors.white,
    fontSize: 16,
    fontFamily: "Serif-Bold",
  },
});