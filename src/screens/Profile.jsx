// Import komponen UI dasar penyusun tata letak profil dari React Native
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// Import SafeAreaView untuk proteksi area potong notch/poni atas layar HP
import { SafeAreaView } from "react-native-safe-area-context";
// Import konfigurasi palet warna tema global
import { colors } from "../../assets/theme";
// Import komponen tombol interaktif Pressable
import { Pressable } from "react-native";
// Import ikon Edit dari paket Lucide
import { Edit } from "lucide-react-native";
// Import hook navigasi rute screen halaman
import { useNavigation } from "@react-navigation/native";
// Komponen utama tampilan halaman profil user
const Profile = () => {
  // Inisialisasi fungsi kontrol navigasi halaman
  const navigation = useNavigation();
  return (
        // Container root utama yang otomatis menyesuaikan area aman layar gawai
    <SafeAreaView style={styles.container}>
      {/* Tombol mengambang (FAB) untuk rute ke form tambah seni baru */}
      <Pressable
        style={styles.floatingButton} // Gaya peletakan melayang absolut di pojok bawah
        onPress={() => navigation.navigate("AddArt")} // Berpindah ke screen AddArt saat ditekan
      >
        {/* Menampilkan ikon edit pena kecil putih di tengah tombol bulat */}
        <Edit color={colors.white} size={20} />
      </Pressable>
      {/* Kartu boks pusat kontainer pembungkus data identitas profil */}
      <View style={styles.profileBox}>
        {/* Komponen penampil gambar file foto profil user */}
        <Image
          source={require("../../assets/profile.jpg")} // Mengambil file berkas foto lokal proyek
          style={styles.image} // Menerapkan gaya ukuran lingkaran bulat pada foto
        />
        {/* Menampilkan teks komponen nama pemilik akun */}
        <Text style={styles.name}>Yusup ZK</Text>        
        {/* Area bagian ranggkaian baris angka data statistik user */}
        <View style={styles.stats}>
          {/* Wadah item baris tunggal kategori total favorit */}
          <View style={styles.item}>
            {/* Komponen teks angka jumlah koleksi item disukai */}
            <Text style={styles.number}>5</Text>
            {/* Label keterangan angka stats */}
            <Text>Favorit</Text>
          </View>
        </View>        
        {/* Tombol aksi sekunder pengubah data profil akun */}
        <TouchableOpacity style={styles.button}>
          {/* Teks label penunjuk tombol edit */}
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
// Eksport komponen halaman profil
export default Profile;
// Objek penataan keindahan layout gaya visual screen profil
const styles = StyleSheet.create({
  container: {
    flex: 1, // Membuka area screen seluas ukuran layar HP penuh
    backgroundColor: colors.background, // Warna latar dasar sesuai tema
    justifyContent: "center", // Posisikan box profil pas di tengah layar vertikal
    alignItems: "center", // Posisikan box profil pas di tengah layar horizontal
  },
  profileBox: { 
    alignItems: "center", // Sejajarkan susunan foto, nama, teks rapi di tengah
    gap: 12 // Jarak renggang konstan ke arah bawah antar-item sebesar 12
  },
  image: {
    width: 110, // Lebar kotak foto profil sebesar 110 piksel
    height: 110, // Tinggi kotak foto profil sebesar 110 piksel
    borderRadius: 60, // Memotong sudut kaku kotak menjadi bulat lingkaran penuh
  },
  floatingButton: {
    backgroundColor: colors.primary, // Warna background tombol memakai warna utama tema
    padding: 15, // Ruang isi sentuh tombol sebesar 15 piksel
    position: "absolute", // Mengaktifkan koordinat posisi bebas melayang di atas layout
    bottom: 24, // Jarak pasang tombol 24 piksel dihitung dari batas bawah layar
    right: 24, // Jarak pasang tombol 24 piksel dihitung dari batas kanan layar
    borderRadius: 15, // Sudut kelengkungan boks mengambang sebesar 15
    elevation: 5, // Android: memunculkan efek bayangan dimensi tingkat 5
  },
  name: {
    fontSize: 18, // Ukuran teks huruf nama sebesar 18 piksel
    fontFamily: "Serif-Bold", // Jenis variasi huruf Serif tebal kustom
    color: colors.primary, // Warna tulisan mengikuti kode utama tema
  },
  stats: { 
    flexDirection: "row", // Membariskan susunan item statistik menyamping horizontal
    gap: 40 // Spasi jarak pemisah antar-item kolom statistik sebesar 40 piksel
  },
  item: { 
    alignItems: "center" // Teks nomor dan label di bawahnya sejajar center vertikal
  },
  number: { 
    fontWeight: "bold" // Mempertebal bobot cetak tampilan visual karakter angka
  },
  button: {
    marginTop: 20, // Spasi jarak pisah batas atas kotak tombol dari komponen stats
    backgroundColor: colors.primary, // Warna latar tombol menggunakan warna primer tema
    padding: 10, // Ketebalan ruang tombol pencet sebesar 10 piksel
    borderRadius: 10, // Kelengkungan di sudut-sudut tombol sebesar 10 piksel
  },
  buttonText: {
    color: colors.white, // Warna teks putih terang kontras mudah terbaca
    fontWeight: "bold", // Mempertebal karakter teks instruksi tombol
  },
});