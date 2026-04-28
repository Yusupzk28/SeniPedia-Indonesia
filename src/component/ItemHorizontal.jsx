// Mengimpor komponen dari React Native
import { View, Text, ImageBackground, StyleSheet } from "react-native";
// Mengimpor icon Heart dari library lucide-react-native
import { Heart } from "lucide-react-native";
// Mengimpor warna dari theme
import { colors } from "../../assets/theme";
// Komponen ItemHorizontal untuk menampilkan item featured dalam bentuk horizontal
const ItemHorizontal = ({ item }) => {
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
        {/*Untuk menempatkan teks dan icon di atas gambar*/}
        <View style={styles.overlay}>
          {/*Untuk menampilkan judul item*/}
          <Text style={styles.title}>{item.title}</Text>
          {/*Digunakan sebagai simbol favorit*/}
          <Heart color="white" />
        </View>
      </ImageBackground>
    </View>
  );
};
// Export komponen agar bisa digunakan di file lain
export default ItemHorizontal;
// StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama item horizontal
  container: {
    marginRight: 15,
    marginVertical: 15,
  },
  // Style untuk ImageBackground
  image: {
    height: 180,
    width: 300,
  },
  // Style khusus gambar
  imageRadius: {
    borderRadius: 15,
  },
  // Overlay untuk teks dan icon di atas gambar
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 15,
  },
  // Style untuk judul
  title: {
    color: colors.white,
    fontSize: 18,
    fontFamily: "Serif-Bold",
  },
});