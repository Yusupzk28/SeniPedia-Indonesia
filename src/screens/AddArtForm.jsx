// Import React dan hook useState untuk pengelolaan data form
import React, { useState } from "react";
// Import kumpulan komponen UI dasar dan notifikasi Alert dari React Native
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, Alert } from "react-native";
// Import ikon ArrowLeft dari library Lucide untuk tombol back
import { ArrowLeft } from "lucide-react-native";
// Import hook navigasi untuk mengarahkan rute kembali halaman
import { useNavigation } from "@react-navigation/native";
// Import data warna tema aplikasi
import { colors } from "../../assets/theme";
// Komponen utama halaman form tambah data seni
const AddArtForm = () => {
  // Inisialisasi fungsi kontrol navigasi screen
  const navigation = useNavigation();
  // Data statis array pilihan kategori kesenian
  const dataCategory = [
    { id: 1, name: "Tari" },
    { id: 2, name: "Musik" },
    { id: 3, name: "Batik" },
    { id: 4, name: "Wayang" },
    { id: 5, name: "Lukisan" },
  ];
  // Inisialisasi state objek untuk menampung seluruh data input form baru
  const [newArt, setNewArt] = useState({
    title: "", // Nama kesenian
    category: {}, // Objek kategori pilihan
    image: "", // URL link gambar
    origin: "", // Daerah asal seni
    desc: "", // Deskripsi singkat
    asalUsul: "", // Cerita asal-usul/sejarah
  });
  // Fungsi dinamis untuk memperbarui nilai properti field tertentu di state
  const handleChange = (key, value) => {
    setNewArt({
      ...newArt, // Pertahankan data field lainnya
      [key]: value, // Ubah nilai field spesifik berdasarkan parameter key
    });
  };
  // Fungsi penanganan ketika tombol simpan ditekan
  const handleSubmit = () => {
    // Memunculkan kotak dialog popup sukses ke layar
    Alert.alert(
      "Berhasil", // Judul popup alert
      "Data kesenian berhasil ditambahkan", // Isi teks pesan alert
      [
        {
          text: "OK", // Teks tombol konfirmasi alert
          // Fungsi pembersih (reset) form kembali kosong saat tombol OK ditekan
          onPress: () => {
            setNewArt({
              title: "",
              category: {},
              image: "",
              origin: "",
              desc: "",
              asalUsul: "",
            });
          },
        },
      ]
    );
    // Mencetak output data objek kesenian baru ke console log debugging
    console.log(newArt);
  };
  return (
    // Wadah utama halaman form yang memenuhi layar gawai
    <View style={styles.container}>
      {/* BAGIAN HEADER */}
      <View style={styles.header}>
        {/* Tombol kembali ke halaman sebelumnya */}
        <Pressable onPress={() => navigation.goBack()}>
          {/* Menampilkan ikon panah kiri hitam ukuran 24 */}
          <ArrowLeft color={colors.black} size={24} />
        </Pressable>
        {/* Wadah pembantu posisi teks judul agar center */}
        <View style={{ flex: 1, alignItems: "center" }}>
          {/* Teks judul halaman header */}
          <Text style={styles.title}>Tambah Kesenian</Text>
        </View>
      </View>
      {/* BAGIAN KONTEN INPUT FORM */}
      <ScrollView
        showsVerticalScrollIndicator={false} // Menyembunyikan bar scroll vertikal di sisi layar
        // Gaya tata letak container isi komponen di dalam ScrollView
        contentContainerStyle={{
          padding: 20, // Jarak dalam sekeliling form sebesar 20 piksel
          gap: 15, // Jarak spasi antar-kotak input sebesar 15 piksel
          paddingBottom: 120, // Jarak bawah ekstra agar inputan tidak tertutup tombol simpan
        }}
      >
        {/* Input Teks: Nama Kesenian */}
        <View style={input.border}>
          <TextInput
            placeholder="Nama Kesenian"
            placeholderTextColor={colors.grey}
            value={newArt.title} // Ikat nilai ke properti title di state
            onChangeText={(text) => handleChange("title", text)} // Update state title saat diketik
            style={input.text}
          />
        </View>
        {/* Input Teks: Asal Daerah */}
        <View style={input.border}>
          <TextInput
            placeholder="Asal Daerah"
            placeholderTextColor={colors.grey}
            value={newArt.origin} // Ikat nilai ke properti origin di state
            onChangeText={(text) => handleChange("origin", text)} // Update state origin saat diketik
            style={input.text}
          />
        </View>
        {/* Input Teks: Deskripsi (Kotak dibuat tinggi) */}
        <View style={[input.border, { minHeight: 150 }]}>
          <TextInput
            placeholder="Deskripsi Kesenian"
            placeholderTextColor={colors.grey}
            multiline // Mengaktifkan input teks paragraf (bisa enter)
            textAlignVertical="top" // Posisi kursor ketikan mulai dari atas kotak
            value={newArt.desc} // Ikat nilai ke properti desc di state
            onChangeText={(text) => handleChange("desc", text)} // Update state desc saat diketik
            style={input.text}
          />
        </View>
        {/* Input Teks: Sejarah Asal Usul (Kotak dibuat tinggi) */}
        <View style={[input.border, { minHeight: 150 }]}>
          <TextInput
            placeholder="Asal Usul Kesenian"
            placeholderTextColor={colors.grey}
            multiline // Mengizinkan input teks panjang multi-baris
            textAlignVertical="top" // Posisi awal kursor berada di atas kotak
            value={newArt.asalUsul} // Ikat nilai ke properti asalUsul di state
            onChangeText={(text) => handleChange("asalUsul", text)} // Update state asalUsul saat diketik
            style={input.text}
          />
        </View>
        {/* Input Teks: Link Gambar */}
        <View style={input.border}>
          <TextInput
            placeholder="Link Gambar"
            placeholderTextColor={colors.grey}
            value={newArt.image} // Ikat nilai ke properti image di state
            onChangeText={(text) => handleChange("image", text)} // Update state image saat diketik
            style={input.text}
          />
        </View>
        {/* Pilihan Kategori Kesenian berbentuk Chip */}
        <View style={input.border}>
          {/* Teks label penanda bagian kategori */}
          <Text style={styles.categoryTitle}>Kategori Seni</Text>
          {/* Wadah baris barisan tombol chip pilihan kategori */}
          <View style={styles.categoryContainer}>
            {/* Melakukan perulangan data untuk merender tiap item kategori */}
            {dataCategory.map((item) => {
              // Cek status apakah ID kategori ini sedang aktif terpilih di state
              const active = item.id === newArt.category.id;
              return (
                // Tombol berbentuk chip pilihan kategori
                <Pressable
                  key={item.id} // Key unik wajib optimasi React
                  onPress={() => handleChange("category", item)} // Masukkan objek kategori ini ke state saat ditekan
                  style={[
                    styles.categoryItem, // Gaya dasar chip
                    {
                      // Latar belakang warna utama jika aktif, warna abu terang jika tidak
                      backgroundColor: active ? colors.primary : "#E5E5E5",
                    },
                  ]}
                >
                  {/* Teks label nama kategori di dalam chip */}
                  <Text
                    style={{
                      // Teks berwarna putih jika aktif, hitam jika tidak aktif
                      color: active ? colors.white : colors.black,
                    }}
                  >
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      {/* BOTTOM BAR: TOMBOL SIMPAN DI BAWAH LAYAR */}
      <View style={styles.bottomBar}>
        {/* Tombol aksi utama kirim form */}
        <Pressable style={styles.button} onPress={handleSubmit}>
          {/* Label teks tombol simpan */}
          <Text style={styles.buttonText}>Simpan</Text>
        </Pressable>
      </View>
    </View>
  );
};
// Ekspor komponen formulir
export default AddArtForm;
// Objek gaya layout khusus komponen halaman AddArtForm
const styles = StyleSheet.create({
  container: {
    flex: 1, // Membuka area layout penuh satu layar penuh
    backgroundColor: colors.background, // Warna latar belakang halaman sesuai tema
  },
  header: {
    flexDirection: "row", // Susun tombol back dan judul menyamping
    alignItems: "center", // Sejajarkan item vertikal di tengah garis
    paddingHorizontal: 20, // Jarak aman batas kiri-kanan header
    paddingTop: 20, // Jarak aman batas atas layar
    paddingBottom: 10, // Jarak batas bawah ruang header
  },
  title: {
    fontSize: 18, // Ukuran font judul 18 piksel
    fontFamily: "Serif-Bold", // Jenis huruf Serif tebal kustom
    color: colors.primary, // Warna teks utama tema aplikasi
  },
  categoryTitle: {
    marginBottom: 10, // Jarak pisah dari barisan chip di bawahnya
    color: colors.grey, // Warna teks abu-abu pudar sebagai label pembantu
    fontSize: 14, // Ukuran teks label 14 piksel
  },
  categoryContainer: {
    flexDirection: "row", // Menyusun chip kategori berjejer ke samping
    flexWrap: "wrap", // Barisan chip otomatis turun ke bawah jika mentok batas layar
    gap: 10, // Jarak renggang konstan antarchip sebesar 10 piksel
  },
  categoryItem: {
    paddingHorizontal: 15, // Ruang isi kiri-kanan teks chip
    paddingVertical: 10, // Ruang isi atas-bawah teks chip
    borderRadius: 20, // Membentuk sudut melengkung oval sempurna pada chip
  },
  bottomBar: {
    padding: 20, // Padding ruang sekeliling tombol simpan
    borderTopWidth: 1, // Garis tepi batas atas bar setebal 1 piksel
    borderColor: "#EEEEEE", // Warna abu-abu super terang untuk garis pembatas
    backgroundColor: colors.background, // Warna latar bar bawah mengikuti tema
  },
  button: {
    backgroundColor: colors.primary, // Latar belakang tombol menggunakan warna utama tema
    padding: 15, // Ketebalan ukuran isi tombol 15 piksel
    borderRadius: 12, // Sudut lengkungan tombol sebesar 12 piksel
    alignItems: "center", // Teks tombol tepat berada di tengah posisi
  },
  buttonText: {
    color: colors.white, // Warna teks label tombol putih kontras
    fontSize: 16, // Ukuran font label 16 piksel
    fontFamily: "Serif-Bold", // Jenis huruf Serif tebal kustom
  },
});
// Gaya bersama khusus untuk kolom-kolom kotak masukan teks form
const input = StyleSheet.create({
  border: {
    borderWidth: 1, // Ketebalan garis tepi kotak input 1 piksel
    borderColor: "#D9D9D9", // Warna abu-abu terang netral untuk border kotak
    borderRadius: 12, // Sudut kelengkangan kotak input sebesar 12 piksel
    padding: 14, // Jarak ketikan teks dari garis kotak sebesar 14 piksel
  },
  text: {
    padding: 0, // Reset padding bawaan agar teks sejajar rapi
    color: colors.black, // Warna hasil input teks hitam pekat
    fontSize: 14, // Ukuran huruf input ketikan 14 piksel
  },
});