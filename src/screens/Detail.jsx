// Import komponen UI dasar dari React Native
import { View, Text, StyleSheet, ImageBackground, ScrollView } from "react-native";
// Import SafeAreaView agar tampilan tidak tertutup notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Import warna dari file theme
import { colors } from "../../assets/theme";
// Import data artList sebagai sumber data
import { artList } from "../data/art";
// Komponen Detail menerima props berupa id
const Detail = ({ id }) => {
  // Mengambil 1 data dari artList berdasarkan id menggunakan method find()
  const item = artList.find((data) => data.id === id);
  // Validasi jika data tidak ditemukan
  if (!item) {
    return (
      // SafeAreaView sebagai container utama
      <SafeAreaView style={styles.container}>
        {/* Menampilkan pesan error */}
        <Text style={styles.errorText}>Data tidak ditemukan</Text>
      </SafeAreaView>
    );
  }
  return (
    // Container utama agar aman dari area layar
    <SafeAreaView style={styles.container}>
      {/* ScrollView agar konten bisa di-scroll */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ImageBackground digunakan untuk menampilkan gambar sebagai background */}
        <ImageBackground 
          // Mengambil gambar dari URL item.image
          source={{ uri: item.image }} 
          // Menggunakan style image
          style={styles.image}
        >
          {/* Overlay untuk memberikan efek gelap di atas gambar */}
          <View style={styles.overlay}>
            {/* Menampilkan judul seni */}
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </ImageBackground>
        {/* Container untuk isi konten */}
        <View style={styles.content}>
          {/* Menampilkan kategori seni */}
          <Text style={styles.category}>
            Kategori: {item.category}
          </Text>
          {/* Iformasi */}
          <View style={styles.infoBox}>
            {/* Label asal daerah */}
            <Text style={styles.label}>Asal Daerah</Text>
            {/* Menampilkan asal daerah */}
            <Text style={styles.value}>{item.origin}</Text>
          </View>
          {/* Deskripsi */}
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          {/* Menampilkan deskripsi dari data */}
          <Text style={styles.desc}>
            {item.desc}
          </Text>
          {/* Asal-Usul */}
          <Text style={styles.sectionTitle}>Asal Usul</Text>
          {/* Menampilkan Asal-Usul dari data */}
          <Text style={styles.desc}>
            {item.asalUsul}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen agar bisa digunakan di file lain
export default Detail;
// Membuat StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama
  container: {
    flex: 1, 
    backgroundColor: colors.background,
  },
  // Style untuk gambar utama
  image: {
    height: 250, 
    justifyContent: "flex-end",
  },
  // Overlay untuk efek gelap pada gambar
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)", 
    padding: 15, 
  },
  // Style untuk judul
  title: {
    color: colors.white, 
    fontSize: 22, 
    fontFamily: "Serif-Bold", 
  },
  // Container konten
  content: {
    padding: 20, 
    gap: 12, 
  },
  // Style kategori
  category: {
    fontWeight: "bold", 
    color: colors.primary, 
  },
  // Box informasi
  infoBox: {
    backgroundColor: colors.white, 
    padding: 15, 
    borderRadius: 10, 
    marginTop: 10, 
    gap: 5, 
    elevation: 2, 
  },
  // Label kecil (judul info)
  label: {
    fontSize: 12,  
    color: colors.grey, 
  },
  // Value (isi info)
  value: {
    fontSize: 14,  
    fontWeight: "bold",  
    marginBottom: 5, 
  },
  // Judul section
  sectionTitle: {
    marginTop: 15, 
    fontSize: 16, 
    fontWeight: "bold", 
    color: colors.primary, 
  },
  // Style deskripsi
  desc: {
    color: colors.black, 
    lineHeight: 22, 
    textAlign: "justify", 
  },
  // Style untuk pesan error
  errorText: {
    textAlign: "center",
    marginTop: 20, 
    color: "red", 
  },
});