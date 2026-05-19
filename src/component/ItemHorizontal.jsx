// Import React Core
import React from "react";
// Import komponen UI dari react-native, kali ini butuh Animated View
import { Text, ImageBackground, StyleSheet, Animated, View, TouchableOpacity, } from "react-native";
// Import tool Navigasi 
import { useNavigation } from "@react-navigation/native";
// Import ikon iconset lukisan vector hati (Heart)
import { Heart } from "lucide-react-native";
// Warna App theme
import { colors } from "../../assets/theme";
// Komponen Card Horizontal Scroll, menerima props `item` dan `style` custom dari parent home (style skala X Y)
const ItemHorizontal = ({ item, style }) => {
  // Akses router
  const navigation = useNavigation();
  // Return komponen item carousel horizontal
  return (
    // Tombol pembungkus dengan action on press
    <TouchableOpacity
      // Opasitas klik sedikit pudar
      activeOpacity={0.8}
      // Pindahkan halaman dengan mengacu id spesifiknya
      onPress={() =>
        navigation.navigate("Detail", {
          artId: item.id,
        })
      }
    >
      {/* View khusus Animated yang dapat menerima transisi interpolasi animasi dari properti "style" props */}
      <Animated.View style={[styles.container, style]}>
        {/* Gambar item kotak slide */}
        <ImageBackground
          // Alamat file CDN online gambar image source array
          source={{ uri: item.image }}
          // Dimensi custom untuk card horizontal slider
          style={styles.image}
          // Bentuk box melengkung image
          imageStyle={styles.radius}
        >
          {/* Overlay transparan shadow gelap di seluruh gambar */}
          <View style={styles.overlay}>
            {/* Teks penempatan nama/judul pada sisi yang sudah dijustify space-between */}
            <Text style={styles.title}>
              {item.title}
            </Text>
            {/* Icon SVG Heart ditaruh melayang menyertai desain layout */}
            <Heart color="white" />
          </View>
        </ImageBackground>
      </Animated.View>
    </TouchableOpacity>
  );
};
// Modul di ekspor ke HomeScreen.js
export default ItemHorizontal;
// Class/Style Objek 
const styles = StyleSheet.create({
  // Container bingkai card
  container: {
    // Jarak atas bawah elemen sekitarnya sejauh 20px
    marginVertical: 20,
  },
  // Gambar spesifikasi ukuran
  image: {
    // Memiliki lebar 250 (ditetapkan dan digunakan matematis di slider home)
    width: 250,
    // Memiliki tinggi konstan 170
    height: 170,
  },
  // Pemotongan pojok gambar frame box melingkar tumpul
  radius: {
    // Ukuran pixel pembulatan
    borderRadius: 12,
  },
  // Konten div isi 
  overlay: {
    // Flex 1 untuk melingkupi
    flex: 1,
    // Spasi maksimum diantara 2 children, memepet teks di atas / bawah dengan hati 
    justifyContent: "space-between",
    // Memberi border ruang dalam sejauh 10 pixel
    padding: 10,
  },
  // Gaya untuk tag text judul
  title: {
    // Dicat text putih
    color: colors.white,
    // Ukuran 16px relatif kebaca jelas 
    fontSize: 16,
    // Font keluarga sans atau serif khusus 
    fontFamily: "Serif-Bold",
  },
});