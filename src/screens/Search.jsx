// Import komponen tata letak dasar StyleSheet dan View dari React Native
import { StyleSheet, View } from "react-native";
// Import React dan hook useState penampung nilai masukan
import React, { useState } from "react";
// Import SafeAreaView penjamin konten aman dari tabrakan notch atas layar HP
import { SafeAreaView } from "react-native-safe-area-context";
// Import komponen kustom SearchBar (kolom cari teks input beranimasi)
import SearchBar from "../component/SearchBar";
// Import data palet warna tema global
import { colors } from "../../assets/theme";
// Komponen induk halaman pencarian (Search Screen)
const Search = () => {
  // State lokal penampung string kalimat kata kunci ketikan cari user
  const [searchPhrase, setSearchPhrase] = useState("");
  return (
    // Wadah root halaman penjamin keselarasan batas aman notch layar ponsel
    <SafeAreaView style={styles.container}>
      {/* Wadah penempatan area atas komponen kolom search bar */}
      <View style={styles.header}>
        {/* Memanggil komponen SearchBar dengan operan data prop kontrol state */}
        <SearchBar
          searchPhrase={searchPhrase} // Prop operan nilai kalimat teks terkini untuk diinput
          setSearchPhrase={setSearchPhrase} // Prop operan fungsi pembaru isi nilai kalimat state induk
        />
      </View>
    </SafeAreaView>
  );
};
// Eksport halaman screen search siap saji navigasi
export default Search;
// Objek rancangan gaya porsi penempatan layout screen pencarian induk
const styles = StyleSheet.create({
  container: {
    flex: 1, // Membuka landasan penuh seluas satu ukuran layar HP yang aktif
    backgroundColor: colors.background, // Set rona warna background netral halaman
  },
  header: {
    paddingHorizontal: 20, // Batas jarak renggang aman sisi kiri dan kanan search bar
    paddingTop: 40, // Batas jarak turun ke bawah dari zona safe area atas
  },
});