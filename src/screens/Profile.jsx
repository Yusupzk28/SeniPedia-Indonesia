// Import React dan hooks (useEffect, useState) yang dibutuhkan
import React, { useEffect, useState } from "react";
// Import komponen-komponen UI dasar dari React Native
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable, FlatList, Alert, } from "react-native";
// Import SafeAreaView agar UI tidak tertutup notch/status bar HP
import { SafeAreaView } from "react-native-safe-area-context";
// Import file warna dari tema aplikasi
import { colors } from "../../assets/theme";
// Import icon Edit dan Trash2 (ikon tempat sampah) dari lucide-react-native
import { Edit, Trash2, } from "lucide-react-native";
// Import hook useNavigation untuk pindah halaman
import { useNavigation } from "@react-navigation/native";
// Import konfigurasi API (axios) untuk request data
import api from "../services/api";
// Deklarasi komponen utama Profile
const Profile = () => {
  // Inisialisasi fungsi navigasi ke dalam variabel navigation
  const navigation = useNavigation();
  // State artList untuk menyimpan data seni, default berupa array kosong
  const [artList, setArtList] = useState([]);
  // Fungsi asynchronous untuk mengambil data seni dari API
  const getArt = async () => {
    // Blok try untuk menangani kode yang mungkin error
    try {
      // Melakukan request GET ke endpoint "/art"
      const response = await api.get("/art");
      // Menyimpan data hasil response ke dalam state artList
      setArtList(response.data);
    // Blok catch jika terjadi error saat request API
    } catch (error) {
      // Menampilkan pesan error di console
      console.log(error);
    }
  };
  // useEffect untuk menjalankan fungsi tertentu saat komponen pertama kali dirender
  useEffect(() => {
    // Memanggil fungsi getArt saat halaman pertama dimuat
    getArt();
    // Menambahkan listener untuk mendeteksi saat halaman ini kembali difokuskan/dibuka
    const unsubscribe = navigation.addListener(
      "focus",
      // Fungsi yang dijalankan saat halaman fokus
      () => {
        // Memanggil kembali getArt untuk memperbarui data
        getArt();
      }
    );
    // Membersihkan listener saat komponen dilepas (unmount) mencegah memory leak
    return unsubscribe;
  // Array kosong menandakan useEffect ini hanya berjalan sekali saat mount
  }, []);
  // Fungsi untuk menangani penghapusan data berdasarkan id
  const handleDelete = (id) => {
    // Memunculkan pop-up alert konfirmasi sebelum menghapus
    Alert.alert(
      // Judul alert
      "Hapus Data",
      // Pesan alert
      "Yakin ingin menghapus data ini?",
      // Array opsi tombol pada alert
      [
        {
          // Tombol Batal
          text: "Batal",
        },
        {
          // Tombol Hapus
          text: "Hapus",
          // Fungsi yang dijalankan saat tombol Hapus ditekan
          onPress: async () => {
            // Blok try untuk proses delete API
            try {
              // Melakukan request DELETE ke endpoint "/art/{id}"
              await api.delete(`/art/${id}`);
              // Memanggil getArt lagi untuk merefresh daftar setelah data dihapus
              getArt();
              // Menampilkan alert sukses
              Alert.alert(
                // Judul alert sukses
                "Berhasil",
                // Pesan alert sukses
                "Data berhasil dihapus"
              );
            // Blok catch jika delete gagal
            } catch (error) {
              // Menampilkan pesan error di console
              console.log(error);
            }
          },
        },
      ]
    );
  };
  // Fungsi untuk merender setiap item/baris pada FlatList
  const renderItem = ({ item }) => {
    return (
      // Pembungkus utama untuk setiap kartu item
      <View style={styles.card}>
        {/* Gambar item kesenian */}
        <Image
          // Sumber gambar diambil dari properti image pada item
          source={{ uri: item.image }}
          // Menerapkan gaya pada gambar kartu
          style={styles.cardImage}
        />
        {/* Pembungkus teks (judul dan kategori) yang memenuhi sisa ruang */}
        <View style={{ flex: 1 }}>
          {/* Menampilkan judul kesenian */}
          <Text style={styles.cardTitle}>
            {item.title}
          </Text>
          {/* Menampilkan kategori kesenian */}
          <Text style={styles.cardCategory}>
            {item.category}
          </Text>
        </View>
        {/* Tombol yang bisa ditekan untuk menghapus item */}
        <Pressable
          // Menjalankan handleDelete dengan id item saat ditekan
          onPress={() => handleDelete(item.id)}
        >
          {/* Menampilkan icon tempat sampah dengan warna primary dan ukuran 22 */}
          <Trash2 color={colors.primary} size={22} />
        </Pressable>
      </View>
    );
  };
  // Tampilan UI utama dari komponen Profile
  return (
    // Membungkus seluruh tampilan dengan SafeAreaView
    <SafeAreaView style={styles.container}>
      {/* List dinamis untuk menampilkan data artList */}
      <FlatList
        // Menentukan sumber data dari state artList
        data={artList}
        // Menentukan key unik untuk setiap item berdasarkan id
        keyExtractor={(item) => item.id}
        // Menyembunyikan scrollbar vertikal
        showsVerticalScrollIndicator={false}
        // Komponen yang dirender di bagian paling atas sebelum list data
        ListHeaderComponent={
          // Menggunakan fragment (tag kosong) untuk membungkus beberapa elemen
          <>
            {/* Pembungkus area profil user */}
            <View style={styles.profileBox}>
              {/* Gambar foto profil dari aset lokal */}
              <Image
                // Sumber gambar dari folder assets
                source={require("../../assets/profile.jpg")}
                // Menerapkan gaya foto profil
                style={styles.image}
              />
              {/* Teks nama user */}
              <Text style={styles.name}>
                Yusup ZK
              </Text>
              {/* Pembungkus area statistik user */}
              <View style={styles.stats}>
                {/* Pembungkus satu buah item statistik */}
                <View style={styles.item}>                  
                  {/* Label teks statistik */}
                  <Text style={styles.textSeni}>Total Seni</Text>
                  {/* Angka jumlah seni berdasarkan panjang array artList */}
                  <Text style={styles.number}>
                    {artList.length}
                  </Text>
                </View>
              </View>
              {/* Tombol untuk edit profil */}
              <TouchableOpacity style={styles.button}>
                {/* Teks di dalam tombol */}
                <Text style={styles.buttonText}>
                  Edit Profile
                </Text>
              </TouchableOpacity>
            </View>
            {/* Judul daftar kesenian */}
            <Text style={styles.listTitle}>
              Data Kesenian
            </Text>
          </>
        }
        // Menentukan fungsi renderItem untuk menggambar tiap baris data
        renderItem={renderItem}
        // Menerapkan padding pada seluruh isi FlatList, termasuk padding bawah agar tidak tertutup tombol mengambang
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 120,
        }}
      />
      {/* Tombol mengambang (Floating Action Button) untuk tambah data */}
      <Pressable
        // Menerapkan gaya untuk tombol mengambang
        style={styles.floatingButton}
        // Navigasi ke halaman "AddArt" saat ditekan
        onPress={() =>
          navigation.navigate("AddArt")
        }
      >
        {/* Ikon Edit di dalam tombol mengambang */}
        <Edit color={colors.white} size={20} />
      </Pressable>
    </SafeAreaView>
  );
};
// Mengekspor komponen agar bisa dipakai di file lain
export default Profile;
// Kumpulan style untuk komponen Profile
const styles = StyleSheet.create({
  // Style untuk container utama layar
  container: {
    // Memenuhi seluruh ruang layar
    flex: 1,
    // Warna background dari tema
    backgroundColor: colors.background,
  },
  // Style untuk box profil user
  profileBox: {
    // Memposisikan konten di tengah secara horizontal
    alignItems: "center",
    // Jarak antar elemen di dalam box
    gap: 12,
    // Jarak margin bawah ke elemen berikutnya
    marginBottom: 30,
  },
  // Style untuk gambar profil
  image: {
    // Lebar gambar
    width: 110,
    // Tinggi gambar
    height: 110,
    // Radius agar gambar menjadi bulat sempurna (setengah dari ukuran width/height)
    borderRadius: 60,
  },
  // Style untuk tombol aksi melayang
  floatingButton: {
    // Warna background primer
    backgroundColor: colors.primary,
    // Jarak ruang di dalam tombol
    padding: 15,
    // Posisinya absolut, lepas dari arus dokumen normal
    position: "absolute",
    // Jarak 24px dari bawah layar
    bottom: 24,
    // Jarak 24px dari kanan layar
    right: 24,
    // Radius sudut tombol
    borderRadius: 15,
    // Efek bayangan (shadow) pada Android
    elevation: 5,
  },
  // Style untuk teks nama
  name: {
    // Ukuran huruf
    fontSize: 18,
    // Jenis font yang digunakan
    fontFamily: "Serif-Bold",
    // Warna teks primer
    color: colors.primary,
  },
  // Style untuk pembungkus angka stat
  stats: {
    // Menyusun elemen secara horizontal (kiri ke kanan)
    flexDirection: "row",
    // Jarak antar item statistik
    gap: 40,
  },
  // Style untuk tiap kotak item statistik
  item: {
    // Teks berada di tengah secara horizontal
    alignItems: "center",
  },
  // Style untuk teks label stat
  textSeni: {
    // Meratakan ke tengah (catatan: pada Text, textAlign lebih tepat, tapi alignItems tidak masalah di dalam View)
    alignItems: "center",
    // Warna teks primer
    color: colors.primary,
  },
  // Style untuk nilai angka statistik
  number: {
    // Ketebalan font
    fontWeight: "bold",
    // Warna teks sekunder
    color: colors.secondary,
  },
  // Style untuk tombol edit profil
  button: {
    // Warna latar primer
    backgroundColor: colors.primary,
    // Padding dalam tombol
    padding: 10,
    // Radius sudut
    borderRadius: 10,
  },
  // Style untuk tulisan pada tombol edit
  buttonText: {
    // Warna putih
    color: colors.white,
    // Teks tebal
    fontWeight: "bold",
  },
  // Style untuk judul di atas list
  listTitle: {
    // Ukuran font
    fontSize: 18,
    // Jenis font khusus
    fontFamily: "Serif-Bold",
    // Margin bawah memberi jarak dari list item
    marginBottom: 15,
    // Warna primer
    color: colors.primary,
  },
  // Style untuk container tiap item data pada list
  card: {
    // Warna latar belakang putih
    backgroundColor: colors.white,
    // Padding bagian dalam kartu
    padding: 12,
    // Sudut melengkung
    borderRadius: 12,
    // Margin bawah memberi jarak antar kartu
    marginBottom: 12,
    // Menyusun isi kartu menyamping (gambar - teks - ikon)
    flexDirection: "row",
    // Menyelaraskan konten secara vertikal di tengah
    alignItems: "center",
    // Jarak antar elemen dalam kartu
    gap: 12,
    // Efek bayangan kecil
    elevation: 2,
  },
  // Style untuk gambar di dalam card
  cardImage: {
    // Lebar gambar
    width: 70,
    // Tinggi gambar
    height: 70,
    // Sudut melengkung pada gambar
    borderRadius: 10,
  },
  // Style untuk judul kesenian dalam card
  cardTitle: {
    // Font khusus
    fontFamily: "Serif-Bold",
    // Ukuran teks
    fontSize: 15,
    // Warna teks primer
    color: colors.primary,
  },
  // Style untuk teks kategori dalam card
  cardCategory: {
    // Warna sekunder
    color: colors.secondary,
    // Margin atas untuk memberi ruang dari judul
    marginTop: 4,
  },
});