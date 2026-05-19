// Import React dan hooks untuk state, referensi, dan efek
import React, { useState, useRef, useEffect } from "react";
// Import komponen UI dasar dan sistem animasi React Native
import { StyleSheet, View, TextInput, Animated, Pressable } from "react-native";
// Import ikon Search, ArrowLeft, dan X dari library Lucide
import { Search, ArrowLeft, X } from "lucide-react-native";
// Import object warna tema global aplikasi
import { colors } from "../../assets/theme";
// Import hook untuk mengontrol navigasi antar-screen
import { useNavigation } from "@react-navigation/native";
// Komponen SearchBar dengan props data kata kunci pencarian
const SearchBar = ({ searchPhrase, setSearchPhrase }) => {
  // Membuat instance navigasi untuk berpindah halaman
  const navigation = useNavigation();
  // Membuat referensi nilai awal animasi (mulai dari angka 0)
  const animation = useRef(new Animated.Value(0)).current;
  // Efek samping yang berjalan otomatis saat komponen muncul (mount)
  useEffect(() => {
    // Menjalankan konfigurasi animasi berbasis waktu
    Animated.timing(animation, {
      // Target nilai akhir animasi adalah 1
      toValue: 1, 
      // Durasi animasi berlangsung selama 400ms
      duration: 400, 
      // Jembatan driver native dimatikan karena menganimasikan layout (gap)
      useNativeDriver: false, 
    // Memulai jalannya animasi
    }).start(); 
  // Array kosong memastikan efek hanya berjalan sekali
  }, []); 
  return (
    // Wadah luar beranimasi untuk seluruh baris search bar
    <Animated.View
      style={[
        // Menerapkan gaya layout container
        styles.container, 
        {
          // Menganimasikan jarak (gap) antar-elemen di dalamnya
          gap: animation.interpolate({
            // Pemetaan input dari 0 sampai 1
            inputRange: [0, 1], 
            // Hasil output jarak dari 0 ke 12 piksel
            outputRange: [0, 12], 
          }),
        },
      ]}
    >
      {/* Wadah beranimasi untuk tombol kembali */}
      <Animated.View
        style={{
          transform: [
            {
              // Menganimasikan skala ukuran tombol (efek memantul)
              scale: animation.interpolate({
	              // Tahapan fase animasi
                inputRange: [0, 0.8, 1], 
		            // Skala membesar ke 1.2 lalu stabil di 1
                outputRange: [0, 1.2, 1], 
              }),
            },
          ],
        }}
      >
        {/* Tombol interaktif untuk memicu aksi navigasi mundur */}
        <Pressable
	        // Memicu fungsi kembali ke halaman sebelumnya
          onPress={() => navigation.goBack()} 
          // Mengatur tingkat opasitas visual saat tombol disentuh
          style={({ pressed }) => ({
	          // Agak pudar (0.6) jika ditekan, normal (1) jika lepas
            opacity: pressed ? 0.6 : 1, 
          })}
        >
          {/* Menampilkan ikon panah kiri abu-abu ukuran 24 */}
          <ArrowLeft color={colors.grey} size={24} />
        </Pressable>
      </Animated.View>
      {/* Kotak utama pembungkus input pencarian */}
      <View style={styles.bar}>
        {/* Menampilkan ikon kaca pembesar pencarian */}
        <Search
	        // Ukuran ikon 18 piksel
          size={18} 
          // Warna hitam jika kolom berisi teks, abu-abu jika kosong
          color={searchPhrase ? colors.black : colors.grey}
        />
        {/* Kolom input teks pencarian */}
        <TextInput
	        // Menerapkan gaya teks input
          style={styles.textinput} 
	        // Teks petunjuk saat kolom kosong
          placeholder="Cari kesenian..." 
	        // Warna abu-abu untuk teks petunjuk
          placeholderTextColor={colors.grey} 
	        // Mengikat nilai input dengan state pencarian
          value={searchPhrase} 
	        // Fungsi pembaru state saat pengguna mengetik
          onChangeText={setSearchPhrase} 
	        // Mematikan fitur koreksi teks otomatis HP
          autoCorrect={false} 
	        // Kolom langsung aktif berfokus saat halaman terbuka
          autoFocus={true} 
        />
        {/* Kondisi: Tombol hapus (X) hanya muncul jika kolom input ada isinya */}
        {searchPhrase && (
          // Tombol silang untuk menghapus teks inputan
          <Pressable
	          // Mengosongkan state pencarian saat ditekan
            onPress={() => setSearchPhrase("")} 
            style={({ pressed }) => ({
	            // Efek opasitas pudar saat ditekan
              opacity: pressed ? 0.6 : 1, 
            })}
          >
            {/* Menampilkan ikon silang hitam ukuran 18 */}
            <X size={18} color={colors.black} />
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
};
// Mengekspor komponen SearchBar agar bisa dipakai file lain
export default SearchBar;
// Objek gaya visual (styling) untuk komponen SearchBar
const styles = StyleSheet.create({
  container: {
    // Menyusun tombol kembali dan kolom input menyamping
    flexDirection: "row", 
    // Menyejajarkan posisi elemen tepat di tengah vertikal
    alignItems: "center", 
  },
  bar: {
    // Menyusun ikon, teks, dan tombol X menyamping
    flexDirection: "row", 
    padding: 10, // Jarak dalam kotak sebesar 10 piksel
    gap: 10, // Jarak antar-item di dalam kotak sebesar 10 piksel
    alignItems: "center", // Sejajarkan item di tengah secara vertikal
    backgroundColor: colors.grey, // Latar belakang kotak warna abu-abu tema
    borderRadius: 10, // Lengkungan sudut kotak sebesar 10 piksel
    flex: 1, // Mengambil seluruh sisa ruang horizontal yang tersedia
  },
  textinput: {
    flex: 1, // Mengisi seluruh ruang kosong di dalam kotak pencarian
    fontSize: 14, // Ukuran teks ketikan 14 piksel
    color: colors.black, // Warna teks ketikan hitam pekat
    padding: 0, // Menghilangkan padding bawaan OS agar teks rapi
  },
});