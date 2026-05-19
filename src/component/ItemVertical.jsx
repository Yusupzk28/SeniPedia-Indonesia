// Import komponen-komponen utama dari modul UI dasar React Native
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet, } from "react-native";
// Import hook untuk kontrol jalur / pindah screen dari React Navigation
import { useNavigation } from "@react-navigation/native";
// Import mapping warna sistem UI 
import { colors } from "../../assets/theme";
// Deklarasi Komponen ItemVertical menerima "item" sebagai property objek data list
const ItemVertical = ({ item }) => {
  // Mengambil dan menyimpan fungsi API pernavigasian applikasi
  const navigation = useNavigation();
  // Pengembalian struktur komponen (JSX)
  return (
    // Membungkus seluruh Item Box agar bisa memiliki aksi sentuh/klik
    <TouchableOpacity
      // Menyetel transparansi ketika sedang disentuh dan ditekan jari ke nilai 80% opacity
      activeOpacity={0.8}
      // Method saat tombol tereksekusi/klik 
      onPress={() =>
        // Navigasi beralih / navigate ke layar "Detail" dengan mengirim data parameter "artId" dari item.id
        navigation.navigate("Detail", {
          artId: item.id,
        })
      }
    >
      {/* Container blok utama box dari baris vertikal */}
      <View style={styles.container}>
        {/* Tag Gambar latar penuh meliputi div / elemen */}
        <ImageBackground
          // Menarik string URL gambar
          source={{ uri: item.image }}
          // Ukuran gambar 
          style={styles.image}
          // Membuat radius / tumpul hanya pada internal gambarnya karena ImageBackground menuntut ImageStyle 
          imageStyle={styles.imageRadius}
        >
          {/* Overlay gradient gelap pudar di bagian bawah teks */}
          <View style={styles.overlay}>
            {/* Tag tulisan judul seni yg posisinya ada di overlay tsb */}
            <Text style={styles.title}>
              {/* String variable dari object list JSON */}
              {item.title}
            </Text>
          </View>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
};
// Mengekspose file agar terbaca oleh import di file HomeScreen
export default ItemVertical;
// Style Component spesifik item vertikal (biasanya lebar 100% dari kolom device)
const styles = StyleSheet.create({
  // Container Utama
  container: {
    // Ketinggian seragam tiap baris diset statis 140
    height: 140,
  },
  // Gambar Latar Background
  image: {
    // Memakan/Meregang penuh sebanyak 100% ketinggian wadah parent container-nya (140)
    height: "100%",
  },
  // Style untuk lengkungan sisi gambar asli
  imageRadius: {
    // Set 12 pixel radius melengkung
    borderRadius: 12,
  },
  // Mask filter penghitam area konten agar teks cerah bisa kebaca
  overlay: {
    // Penuhi elemen gambar penuh
    flex: 1,
    // Posisikan susunan item(Text) terpepet ke sumbu akhir bawah bawah 
    justifyContent: "flex-end",
    // Atur rongga celah
    padding: 10,
  },
  // Penataan Tulisan
  title: {
    // Putih 
    color: colors.white,
    // Jenis font custom 
    fontFamily: "Serif-Bold",
  },
});