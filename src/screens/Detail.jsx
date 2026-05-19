// Import library dari react
import React, { useEffect, useState } from "react";
// Import komponen dasar React Native
import { View, Text, StyleSheet, ImageBackground, ScrollView, } from "react-native";
// Import utilitas layar aman
import { SafeAreaView } from "react-native-safe-area-context";
// Import object warna
import { colors } from "../../assets/theme";
// Import file API untuk request
import api from "../services/api";
// Komponen Detail menerima props route karena dibuka lewat navigasi
const Detail = ({ route }) => {
  // Destructuring (mengeluarkan) artId dari parameter (params) yang dilempar dari layar sebelumnya
  const { artId } = route.params;
  // State "item" untuk menampung satu objek detail kesenian, nilai awalnya null
  const [item, setItem] = useState(null);
  // Fungsi async khusus request ke API berdasarkan artId
  const getArtDetail = async () => {
    // Coba mengeksekusi fetch
    try {
      // Memanggil method GET dengan ID spesifik
      const response = await api.get(`/art/${artId}`);
      // Simpan datanya ke dalam state
      setItem(response.data);
    // Jika request gagal
    } catch (error) {
      // Tulis di console
      console.log(error);
    }
  };
  // Efek berjalan sekali saat layar dibuka
  useEffect(() => {
    // Menjalankan proses request detail
    getArtDetail();
  }, []);
  // Jika data state item masih null (sedang di-load atau gagal)
  if (!item) {
    // Mereturn tampilan khusus loading text
    return (
      // Area aman dari poni
      <SafeAreaView style={styles.container}>
        {/* Teks pemberitahuan loading */}
        <Text style={styles.errorText}>
          Loading...
        </Text>
      </SafeAreaView>
    );
  }
  // Mereturn UI lengkap apabila data berhasil didapat
  return (
    // Membungkus layar pada safe area
    <SafeAreaView style={styles.container}>
      {/* Mengizinkan konten untuk bisa di scroll secara vertikal */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Komponen gambar yang dapat digunakan sebagai background untuk komponen lain */}
        <ImageBackground
          // Image bersumber dari properti image data object
          source={{ uri: item.image }}
          // Menyetel tinggi gambar latar
          style={styles.image}
        >
          {/* Overlay hitam transparan di atas gambar untuk mempertajam teks */}
          <View style={styles.overlay}>
            {/* Judul kesenian yang muncul di atas gambar */}
            <Text style={styles.title}>
              {item.title}
            </Text>
          </View>
        </ImageBackground>
        {/* Kontainer untuk informasi deskripsi dsb */}
        <View style={styles.content}>
          {/* Label kategori data */}
          <Text style={styles.category}>
            Kategori: {item.category}
          </Text>
          {/* Box penampung informasi asal daerah */}
          <View style={styles.infoBox}>
            {/* Teks penanda label daerah */}
            <Text style={styles.label}>
              Asal Daerah
            </Text>
            {/* Isi/nilai dari asal daerah */}
            <Text style={styles.value}>
              {item.origin}
            </Text>
          </View>
          {/* Judul seksi bagian deskripsi */}
          <Text style={styles.sectionTitle}>
            Deskripsi
          </Text>
          {/* Menampilkan teks panjang paragraf deskripsi */}
          <Text style={styles.desc}>
            {item.desc}
          </Text>
          {/* Judul seksi bagian sejarah / asal-usul */}
          <Text style={styles.sectionTitle}>
            Asal Usul
          </Text>
          {/* Menampilkan teks panjang asal-usul seni */}
          <Text style={styles.desc}>
            {item.asalUsul}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Export Detail
export default Detail;
// Style aplikasi detail
const styles = StyleSheet.create({
  // Container terluar
  container: {
    // Memenuhi ruang tersisa
    flex: 1,
    // Warna background app
    backgroundColor: colors.background,
  },
  // Gambar latar utama
  image: {
    // Tinggi absolut 250px
    height: 250,
    // Meletakkan elemen/children (teks judul) di bagian paling bawah container gambar
    justifyContent: "flex-end",
  },
  // Filter overlay
  overlay: {
    // Hitam dengan opacity transparansi 40%
    backgroundColor: "rgba(0,0,0,0.4)",
    // Padding ruang dalam
    padding: 15,
  },
  // Judul overlay gambar
  title: {
    // Warna teks putih
    color: colors.white,
    // Ukuran lebih besar
    fontSize: 22,
    // Jenis font
    fontFamily: "Serif-Bold",
  },
  // Box utama penampung teks detail
  content: {
    // Ruang di sekeliling konten padding 20
    padding: 20,
    // Gap/spasi antar elemen
    gap: 12,
  },
  // Style untuk teks kategori
  category: {
    // Font dicetak tebal
    fontWeight: "bold",
    // Warna tema primer
    color: colors.primary,
  },
  // Kotak asal daerah
  infoBox: {
    // Background putih solid
    backgroundColor: colors.white,
    // Padding di dalamnya
    padding: 15,
    // Sudut tumpul box
    borderRadius: 10,
    // Jarak menjauh ke atas sedikit
    marginTop: 10,
    // Jarak tipis antar isi label dan value
    gap: 5,
    // Shadow di platform android
    elevation: 2,
  },
  // Label teks kecil abu-abu
  label: {
    // Font kecil 12
    fontSize: 12,
    // Warna abu
    color: colors.grey,
  },
  // Nilai text (nama daerahnya)
  value: {
    // Font sedang 14
    fontSize: 14,
    // Teks ditebalkan
    fontWeight: "bold",
  },
  // Sub-judul dalam konten (Deskripsi / Asal-usul)
  sectionTitle: {
    // Beri jarak atas memisah dari komponen sebelum
    marginTop: 15,
    // Ukuran 16
    fontSize: 16,
    // Ketebalan bold
    fontWeight: "bold",
    // Menggunakan color primary
    color: colors.primary,
  },
  // Paragraf / teks panjang
  desc: {
    // Warna solid hitam
    color: colors.black,
    // Memberikan jarak antar baris teks (spasi paragraf)
    lineHeight: 22,
    // Meratakan sisi kiri dan kanan (justify)
    textAlign: "justify",
  },
  // Teks loading atau kegagalan
  errorText: {
    // Teks di tengah
    textAlign: "center",
    // Jarak atas
    marginTop: 20,
    // Warna merah peringatan
    color: "red",
  },
});