// Mengimpor library React dan hook useState, useEffect dari paket 'react'
import React, { useEffect, useState } from "react";
// Mengimpor komponen visual dasar dari 'react-native'
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable, FlatList, Alert, } from "react-native";
// Mengimpor SafeAreaView dari 'react-native-safe-area-context' untuk menyesuaikan tampilan dengan batas layar perangkat
import { SafeAreaView } from "react-native-safe-area-context";
// Mengimpor objek warna dari file tema lokal
import { colors } from "../../assets/theme";
// Mengimpor ikon Edit dan Trash2 dari library 'lucide-react-native'
import { Edit, Trash2, } from "lucide-react-native";
// Mengimpor hook useNavigation untuk akses navigasi antar layar
import { useNavigation } from "@react-navigation/native";
// Mengimpor konfigurasi koneksi Supabase dari file libs
import { supabase } from "../libs/supabase";

// Mendefinisikan komponen utama Profile
const Profile = () => {
  // Inisialisasi hook navigasi ke variabel navigation
  const navigation = useNavigation();
  // Mendefinisikan state artList untuk menyimpan array data kesenian
  const [artList, setArtList] = useState([]);
  
  // Fungsi asinkron untuk mengambil data dari Supabase
  const getArt = async () => {
    // Memulai blok try untuk penanganan error
    try {
      // Melakukan request select ke tabel 'arts' di database
      const { data, error } = await supabase.from("arts").select("*");
      // Jika variabel error ada isinya, lempar error tersebut
      if (error) throw error;
      // Memasukkan hasil query data ke dalam state artList
      setArtList(data);
    } catch (error) {
      // Mencetak error ke konsol jika pengambilan data gagal
      console.log(error);
    }
  };

  // Hook useEffect untuk menjalankan logika saat komponen dimuat atau fokus
  useEffect(() => {
    // Memanggil fungsi getArt saat komponen pertama kali di-mount
    getArt();
    // Mendefinisikan listener untuk event 'focus' pada navigasi
    const unsubscribe = navigation.addListener("focus", () => {
      // Memanggil ulang getArt saat halaman kembali menjadi aktif (fokus)
      getArt();
    });
    // Mengembalikan fungsi untuk menghapus listener saat komponen unmount
    return unsubscribe;
  }, []); // Array kosong memastikan efek hanya berjalan sekali saat mount

  // Fungsi untuk menghapus data berdasarkan parameter id
  const handleDelete = (id) => {
    // Menampilkan alert konfirmasi sistem
    Alert.alert(
      "Hapus Data", // Judul alert
      "Yakin ingin menghapus data ini?", // Pesan alert
      [
        // Tombol opsi 1: Batal (tidak melakukan apa-apa)
        { text: "Batal", },
        // Tombol opsi 2: Hapus
        {
          text: "Hapus", 
          // Fungsi async yang berjalan saat tombol Hapus ditekan
          onPress: async () => {
            // Memulai blok try untuk operasi delete
            try {
              // Menghapus baris dari tabel 'arts' berdasarkan ID yang sesuai
              await supabase.from("arts").delete().eq("id", id);
              // Memuat ulang data setelah penghapusan
              getArt();
              // Memberikan feedback sukses melalui alert
              Alert.alert("Berhasil", "Data berhasil dihapus");
            } catch (error) {
              // Mencetak error jika proses delete gagal
              console.log(error);
            }
          },
        },
      ]
    );
  };

  // Fungsi untuk merender tiap item dalam FlatList
  const renderItem = ({ item }) => {
    return (
      // Komponen View sebagai pembungkus kartu
      <View style={styles.card}>
        {/* Menampilkan gambar item dengan source URI */}
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        {/* View pembungkus teks dengan flex: 1 agar memenuhi sisa ruang */}
        <View style={{ flex: 1 }}>
          {/* Menampilkan judul kesenian */}
          <Text style={styles.cardTitle}>{item.title}</Text>
          {/* Menampilkan kategori kesenian */}
          <Text style={styles.cardCategory}>{item.category}</Text>
        </View>
        {/* Tombol interaktif untuk menghapus item */}
        <Pressable onPress={() => handleDelete(item.id)}>
          {/* Icon tempat sampah */}
          <Trash2 color={colors.primary} size={22} />
        </Pressable>
      </View>
    );
  };

  // Bagian utama render antarmuka
  return (
    // SafeAreaView memastikan konten tidak tertutup status bar
    <SafeAreaView style={styles.container}>
      {/* FlatList untuk menampilkan daftar data secara efisien */}
      <FlatList
        data={artList} // Sumber data array dari state
        keyExtractor={(item) => item.id} // Kunci unik setiap item berdasarkan ID
        showsVerticalScrollIndicator={false} // Menyembunyikan bar scroll vertikal
        // Header komponen untuk bagian profil
        ListHeaderComponent={
          <>
            {/* Box container untuk profil */}
            <View style={styles.profileBox}>
              {/* Foto profil */}
              <Image source={require("../../assets/profile.jpg")} style={styles.image} />
              {/* Nama pengguna */}
              <Text style={styles.name}>Yusup ZK</Text>
              {/* Box statistik */}
              <View style={styles.stats}>
                {/* Item statistik */}
                <View style={styles.item}>
                  <Text style={styles.textSeni}>Total Seni</Text>
                  <Text style={styles.number}>{artList.length}</Text>
                </View>
              </View>
              {/* Tombol edit profil */}
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
            {/* Judul list */}
            <Text style={styles.listTitle}>Data Kesenian</Text>
          </>
        }
        renderItem={renderItem} // Fungsi untuk menggambar tiap baris item
        // Styling untuk konten di dalam FlatList
        contentContainerStyle={{ padding: 20, paddingBottom: 120, }}
      />
      {/* Tombol melayang untuk tambah data */}
      <Pressable style={styles.floatingButton} onPress={() => navigation.navigate("AddArt")}>
        {/* Ikon di dalam tombol */}
        <Edit color={colors.white} size={20} />
      </Pressable>
    </SafeAreaView>
  );
};

// Ekspor komponen Profile
export default Profile;

// Definisi styling menggunakan StyleSheet
const styles = StyleSheet.create({
  // Container utama layar
  container: { flex: 1, backgroundColor: colors.background, },
  // Kotak profil
  profileBox: { alignItems: "center", gap: 12, marginBottom: 30, },
  // Gambar profil
  image: { width: 110, height: 110, borderRadius: 60, },
  // Tombol melayang
  floatingButton: { backgroundColor: colors.primary, padding: 15, position: "absolute", bottom: 24, right: 24, borderRadius: 15, elevation: 5, },
  // Nama user
  name: { fontSize: 18, fontFamily: "Serif-Bold", color: colors.primary, },
  // Stats
  stats: { flexDirection: "row", gap: 40, },
  // Item stat
  item: { alignItems: "center", },
  // Label teks stat
  textSeni: { alignItems: "center", color: colors.primary, },
  // Angka stat
  number: { fontWeight: "bold", color: colors.secondary, },
  // Tombol edit
  button: { backgroundColor: colors.primary, padding: 10, borderRadius: 10, },
  // Teks tombol
  buttonText: { color: colors.white, fontWeight: "bold", },
  // Judul list
  listTitle: { fontSize: 18, fontFamily: "Serif-Bold", marginBottom: 15, color: colors.primary, },
  // Kartu item
  card: { backgroundColor: colors.white, padding: 12, borderRadius: 12, marginBottom: 12, flexDirection: "row", alignItems: "center", gap: 12, elevation: 2, },
  // Gambar kartu
  cardImage: { width: 70, height: 70, borderRadius: 10, },
  // Judul di kartu
  cardTitle: { fontFamily: "Serif-Bold", fontSize: 15, color: colors.primary, },
  // Kategori di kartu
  cardCategory: { color: colors.secondary, marginTop: 4, },
});