// Import komponen  dari React Native
import { View, Text, ImageBackground, StyleSheet } from "react-native";
// Import object colors dari file theme
import { colors } from "../../assets/theme";
// Komponen CardItem menerima props "item"
const CardItem = ({ item }) => {
  return (
    // View sebagai container utama card
    <View style={styles.container}>
      {/*Digunakan untuk menampilkan gambar sebagai background*/}
      <ImageBackground
        // style untuk ukuran gambar
        style={styles.image} 
        // style untuk gambar (border radius)
        imageStyle={styles.imageRadius} 
        // mengambil gambar dari internet
        source={{ uri: item.image }} 
      >
        {/*Digunakan untuk menampilkan teks di atas gambar*/}
        <View style={styles.overlay}>
          {/*  Menampilkan judul dari item*/}
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </ImageBackground>
    </View>
  );
};
// Export komponen agar bisa digunakan di file lain
export default CardItem;
// Membuat StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama card
  container: {
    height: 140,
  },
  // Style untuk ImageBackground
  image: {
    height: "100%",
  },
  // Style khusus untuk gambar
  imageRadius: {
    borderRadius: 12,
  },
  // Overlay untuk teks di atas gambar
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 10,
  },
  // Style untuk teks judul
  title: {
    color: colors.white,
    fontSize: 16,
    fontFamily: "Serif-Bold",
  },
});