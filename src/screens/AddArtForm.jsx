// Import react dan useState
import React, { useState } from "react";
// Import utilitas UI dasar react-native
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, Alert, ActivityIndicator, } from "react-native";
// Import Ikon panah kiri
import { ArrowLeft } from "lucide-react-native";
// Import fungsi router untuk kembali atau pindah layar
import { useNavigation } from "@react-navigation/native";
// Import tema warna global
import { colors } from "../../assets/theme";
// Import file fetch api 
import api from "../services/api";
// Fungsi komponen Form Tambah
const AddArtForm = () => {
  // Navigation hook dipanggil ke dalam satu variabel
  const navigation = useNavigation();
  // Array objek statis untuk list button pilihan kategori seni
  const dataCategory = [
    { id: 1, name: "Tari" },
    { id: 2, name: "Musik" },
    { id: 3, name: "Batik" },
    { id: 4, name: "Wayang" },
    { id: 5, name: "Lukisan" },
  ];
  // State loading saat sedang proses pengiriman API, default false
  const [loading, setLoading] = useState(false);
  // State untuk menampung satu objek form berisi input teks pengguna
  const [newArt, setNewArt] = useState({
    title: "",
    category: {},
    image: "",
    origin: "",
    desc: "",
    asalUsul: "",
  });
  // Fungsi dinamis yang akan update state 'newArt' tiap ketikan terjadi 
  const handleChange = (key, value) => {
    setNewArt({
      // Menduplikasi/menyalin isi data newArt lama (spread operator)
      ...newArt,
      // Menimpa nilai key yang dituju dengan nilai baru dari input
      [key]: value,
    });
  };
  // Fungsi dieksekusi saat tombol 'Simpan' ditekan
  const handleSubmit = async () => {
    // Logical IF memvalidasi apakah ada field yang kosong, kategori dicek .name-nya
    if (
      !newArt.title ||
      !newArt.origin ||
      !newArt.image ||
      !newArt.desc ||
      !newArt.asalUsul ||
      !newArt.category.name
    ) {
      // Menampilkan alert error bahwa data tidak komplit
      Alert.alert(
        "Peringatan",
        "Semua data wajib diisi"
      );
      // Menghentikan laju eksekusi function jika field kosong
      return;
    }
    // Memulai blok request
    try {
      // Mengubah tombol menjadi muter loading
      setLoading(true);
      // Mengirim request data dengan method POST agar terekam ke database/mockapi
      await api.post("/art", {
        title: newArt.title,
        // Dari object category, ambil .name nya saja untuk disimpan stringnya di DB
        category: newArt.category.name,
        image: newArt.image,
        origin: newArt.origin,
        desc: newArt.desc,
        asalUsul: newArt.asalUsul,
        // Buat timestamp unix detik ini sebagai waku pembuatan data
        createdAt: Date.now(),
      });
      // Menampilkan pop-up peringatan hijau atau sukses masuk
      Alert.alert(
        "Berhasil",
        "Data kesenian berhasil ditambahkan"
      );
      // Membersihkan form (mengosongkan) kembali ke sedia kala usai sukses
      setNewArt({
        title: "",
        category: {},
        image: "",
        origin: "",
        desc: "",
        asalUsul: "",
      });
      // Kembali otomatis ke layer/halaman yang memanggil ini (pop / close)
      navigation.goBack();
    // Memproses jika post request gagal
    } catch (error) {
      // Print detil teknis error dari axios response (jika ada) di console
      console.log(
        "ERROR ADD DATA : ",
        error.response?.data || error.message
      );
      // Muncul alert di UI pengguna
      Alert.alert(
        "Error",
        "Gagal menambahkan data"
      );
    // Finally akan selalu dieksekusi apapun hasil dari try-catch
    } finally {
      // Mengembalikan UI status tombol loading ke semula false
      setLoading(false);
    }
  };
  // Mengembalikan Render Tree React komponen UI 
  return (
    // Pembungkus utama 
    <View style={styles.container}>
      {/* HEADER NAVIGASI */}
      <View style={styles.header}>
        {/* Tombol kembali pakai Pressable agar ada efek jika disentuh */}
        <Pressable onPress={() => navigation.goBack()}>
          {/* Ikon kembali */}
          <ArrowLeft color={colors.black} size={24} />
        </Pressable>
        {/* Kotak container tulisan header memakan sisa tempat ke tengah */}
        <View style={{ flex: 1, alignItems: "center" }}>
          {/* Label halaman saat ini */}
          <Text style={styles.title}>
            Tambah Kesenian
          </Text>
        </View>
      </View>
      {/* FORM UTAMA DENGAN SCROLL */}
      <ScrollView
        // Hilangkan garis penunjuk scroll vertikal
        showsVerticalScrollIndicator={false}
        // Styling padding isi pada ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 15,
          paddingBottom: 120, // Beri jarak sisa bawah form agar tak tabrakan sama menu dsb
        }}
      >
        {/* Input Text Box: Nama/Judul */}
        <View style={input.border}>
          <TextInput
            // Tulisan default buram
            placeholder="Nama Kesenian"
            // Warna tulisan default dari tema
            placeholderTextColor={colors.grey}
            // Bind nilai teks ke state
            value={newArt.title}
            // Saat diketik panggil fungsi update state 'title'
            onChangeText={(text) =>
              handleChange("title", text)
            }
            // Memberi gaya pada input field
            style={input.text}
          />
        </View>
        {/* Input Text Box: Asal daerah */}
        <View style={input.border}>
          <TextInput
            // Penanda teks box
            placeholder="Asal Daerah"
            // Warna placeholder
            placeholderTextColor={colors.grey}
            // Mengambil dari properti origin state
            value={newArt.origin}
            // Memicu perubahan di kunci 'origin'
            onChangeText={(text) =>
              handleChange("origin", text)
            }
            // Style teks input
            style={input.text}
          />
        </View>
        {/* Input Text Area: Deskripsi (minHeight 150 dibuat tinggi biar kotak besar) */}
        <View style={[input.border, { minHeight: 150 }]}>
          <TextInput
            // Judul box panjang
            placeholder="Deskripsi"
            // Warna teks
            placeholderTextColor={colors.grey}
            // Multiline mengizinkan user mengetik dienter/banyak baris seperti textarea HTML
            multiline
            // Teks box dimulai dari ujung pojok kiri atas
            textAlignVertical="top"
            // Variabel isi value deskripsi
            value={newArt.desc}
            // Method panggil update state
            onChangeText={(text) =>
              handleChange("desc", text)
            }
            // style
            style={input.text}
          />
        </View>
        {/* Input Text Area: Asal usul sejarah panjang */}
        <View style={[input.border, { minHeight: 150 }]}>
          <TextInput
            // Tulisan box awal
            placeholder="Asal Usul"
            // Warnai placeholder
            placeholderTextColor={colors.grey}
            // Izinkan paragraf multi-baris
            multiline
            // Start kursor di sebelah paling atas (bukan di tengah vertikal)
            textAlignVertical="top"
            // Diikat dengan field asalUsul
            value={newArt.asalUsul}
            // Menjalankan fungsi updater state 
            onChangeText={(text) =>
              handleChange("asalUsul", text)
            }
            // Format styling
            style={input.text}
          />
        </View>
        {/* Input Text Box biasa: Untuk masukkin URL/Link gambar online */}
        <View style={input.border}>
          <TextInput
            // Hint bahwa ini butuh link/URL gambar
            placeholder="Link Gambar"
            // Warna hint
            placeholderTextColor={colors.grey}
            // State
            value={newArt.image}
            // Update khusus target "image"
            onChangeText={(text) =>
              handleChange("image", text)
            }
            // Style
            style={input.text}
          />
        </View>
        {/* Container untuk Pemilihan Kategori Seni */}
        <View style={input.border}>
          {/* Label untuk Kategori Seni */}
          <Text style={styles.categoryTitle}>
            Kategori Seni
          </Text>
          {/* Area map/looping memunculkan daftar jenis seni bentuk button chips/pil */}
          <View style={styles.categoryContainer}>
            {/* Lakukan mapping dari array kategori data statis */}
            {dataCategory.map((item) => {
              // Menentukan apakah item pada iterasi saat ini sama ID-nya dengan kategori di state object (mengecek status tombol hidup/aktif)
              const active =
                item.id === newArt.category.id;
              // Me-return tombol pill 
              return (
                <Pressable
                  // Key id index untuk loop reat
                  key={item.id}
                  // Mengubah seluruh objek 'category' di state newArt menjadi item objek ini
                  onPress={() =>
                    handleChange("category", item)
                  }
                  // Dynamic array style: menggabungkan base-style dengan style yang disesuaikan kondisi "active"
                  style={[
                    styles.categoryItem,
                    {
                      // Latar berganti jadi primery jika aktif, sebaliknya warna abu mati
                      backgroundColor: active
                        ? colors.primary
                        : "#E5E5E5",
                    },
                  ]}
                >
                  {/* Teks penamaan kategori pill */}
                  <Text
                    style={{
                      // Warnanya otomatis kontras dari background-nya (aktif jadi putih)
                      color: active
                        ? colors.white
                        : colors.black,
                    }}
                  >
                    {/* Hasil cetakan teks "Tari", "Musik", dst */}
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      {/* FOOTER BAR BAWAH UNTUK TOMBOL SUBMIT */}
      <View style={styles.bottomBar}>
        {/* Tombol aksi penyimpanan ke database */}
        <Pressable
          // Class style tombol simpan
          style={styles.button}
          // Binding action men-submit post payload 
          onPress={handleSubmit}
          // Men-disable (tdk bisa diklik) jika state loading true, menghindari dobel trigger post
          disabled={loading}
        >
          {/* Trender secara bersyarat if else: */}
          {loading ? (
            // Output true: Tampilkan logo putaran loading kalau sedang proses API
            <ActivityIndicator color={colors.white} />
          ) : (
            // Output false: Tampilkan teks 'Simpan' ketika idle tak ada request berjalan
            <Text style={styles.buttonText}>
              Simpan
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
};
// Export page modul
export default AddArtForm;
// Objek Stylesheet utama 
const styles = StyleSheet.create({
  // Style layar full container 
  container: {
    // Ruang penuh flex 1
    flex: 1,
    // Warna Latar global
    backgroundColor: colors.background,
  },
  // Bagian header navigasi back form
  header: {
    // Penataan tombol arrow dan tengah jadi menyamping
    flexDirection: "row",
    // Agar presisi posisinya terpusat vertikal
    alignItems: "center",
    // Ruang sisi-sisinya 20px
    paddingHorizontal: 20,
    // Ruang atap header
    paddingTop: 20,
    // Bawah atap header 10
    paddingBottom: 10,
  },
  // Tulisan title "Tambah Kesenian"
  title: {
    // Ukuran tulisan
    fontSize: 18,
    // Font khusus aplikasi
    fontFamily: "Serif-Bold",
    // Warnai dengan primery
    color: colors.primary,
  },
  // Judul kecil form "Kategori Seni"
  categoryTitle: {
    // Menjauh dari tombol pill
    marginBottom: 10,
    // Warna suram abu text
    color: colors.grey,
    // Ukuran relatif kecil
    fontSize: 14,
  },
  // Area container yang melingkupi pil tombol-tombol
  categoryContainer: {
    // Menyamping row
    flexDirection: "row",
    // Mengizinkan item/pil turun ke baris bawah bila ruangan layar horizontal habis
    flexWrap: "wrap",
    // Spasi masing2 antar pil nya
    gap: 10,
  },
  // Style setiap satu biji pil tombol
  categoryItem: {
    // Jarak padding kiri kanan luas
    paddingHorizontal: 15,
    // Jarak padding atas bawah sedang
    paddingVertical: 10,
    // Lekukan pil tumpul tajam melingkar
    borderRadius: 20,
  },
  // View untuk kotak di batas bawah layar / sticky 
  bottomBar: {
    // Jarak sekeliling 20
    padding: 20,
    // Menampilkan bingkai atas baris setebal 1 px
    borderTopWidth: 1,
    // Warna bingkai border
    borderColor: "#EEEEEE",
    // Background senada 
    backgroundColor: colors.background,
  },
  // Komponen style tombol utama submit 
  button: {
    // Blok warna primery
    backgroundColor: colors.primary,
    // Isi rongga dalamnya 
    padding: 15,
    // Dilengkungkan
    borderRadius: 12,
    // Centerkan tulisan
    alignItems: "center",
  },
  // Tulisan dalam button itu 
  buttonText: {
    // Warnanya putih
    color: colors.white,
    // Besaran teks normal
    fontSize: 16,
    // Di tebalkan 
    fontFamily: "Serif-Bold",
  },
});
// Stylesheet khusus untuk form input styling secara terpisah agar kode rapi
const input = StyleSheet.create({
  // Gaya Outline / bingkai pembungkus form
  border: {
    // Ketebalan sisi bingkai 1 pixel
    borderWidth: 1,
    // Garis bingkai abu muda hex
    borderColor: "#D9D9D9",
    // Menumpulkan sudut box 12px
    borderRadius: 12,
    // Ruang batas isi dan garis sebanyak 14
    padding: 14,
  },
  // Gaya tulisan yang sedang diketik dalam komponen InputText
  text: {
    // Menihilkan default padding bawaan Input
    padding: 0,
    // Text output berwarna hitam absolut
    color: colors.black,
    // Text kecil standar
    fontSize: 14,
  },
});