// Mengimpor React dan hook useState untuk manajemen state lokal
import React, { useState } from "react";
// Mengimpor komponen dan utilitas bawaan dari React Native untuk membangun UI
import {
  View, // Komponen dasar sebagai wadah/container untuk elemen lain
  Text, // Komponen untuk menampilkan teks
  TextInput, // Komponen input teks agar pengguna dapat mengetik
  Pressable, // Komponen yang mendeteksi sentuhan/klik pengguna
  StyleSheet, // Utilitas untuk membuat objek gaya (styling)
  ScrollView, // Komponen wadah yang memungkinkan isinya di-scroll
  Alert, // API untuk menampilkan popup peringatan/pesan
  ActivityIndicator, // Komponen untuk menampilkan animasi loading (spinner)
} from "react-native";
// Mengimpor ikon panah kiri dari library lucide-react-native
import { ArrowLeft } from "lucide-react-native";
// Mengimpor hook navigasi untuk berpindah antar layar
import { useNavigation } from "@react-navigation/native";
// Mengimpor palet warna kustom dari file tema lokal
import { colors } from "../../assets/theme";
// Mengimpor seluruh fungsi dari expo-image-picker untuk mengakses galeri/kamera
import * as ImagePicker from "expo-image-picker";
// Mengimpor seluruh fungsi dari expo-image-manipulator untuk mengedit (kompres/resize) gambar
import * as ImageManipulator from "expo-image-manipulator";
// Mengimpor instance Supabase yang sudah dikonfigurasi untuk interaksi database & storage
import { supabase } from "../libs/supabase";
// Mendeklarasikan komponen fungsional utama bernama AddArtForm
const AddArtForm = () => {
  // Menginisialisasi objek navigasi untuk fungsi kembali (goBack) atau pindah halaman
  const navigation = useNavigation();
  // Mendeklarasikan array berisi objek daftar kategori seni sebagai pilihan statis
  const dataCategory = [
    { id: 1, name: "Tari" }, // Objek kategori Tari dengan id 1
    { id: 2, name: "Musik" }, // Objek kategori Musik dengan id 2
    { id: 3, name: "Batik" }, // Objek kategori Batik dengan id 3
    { id: 4, name: "Wayang" }, // Objek kategori Wayang dengan id 4
    { id: 5, name: "Lukisan" }, // Objek kategori Lukisan dengan id 5
  ];
  // Membuat state 'loading' dengan nilai awal 'false' untuk status proses submit
  const [loading, setLoading] = useState(false);
  // Membuat state 'image' dengan nilai awal 'null' untuk menyimpan URI gambar sementara
  const [image, setImage] = useState(null);
  // Membuat state 'newArt' berupa objek untuk menampung data input form
  const [newArt, setNewArt] = useState({
    title: "", // Menyimpan judul kesenian, awal kosong
    category: {}, // Menyimpan objek kategori yang dipilih, awal kosong
    origin: "", // Menyimpan daerah asal kesenian, awal kosong
    desc: "", // Menyimpan deskripsi kesenian, awal kosong
    asalUsul: "", // Menyimpan teks asal usul/sejarah kesenian, awal kosong
  });
  // Fungsi untuk memperbarui state 'newArt' secara dinamis berdasarkan input
  const handleChange = (key, value) => {
    // Memperbarui state 'newArt' menggunakan setter
    setNewArt({
      ...newArt, // Menyalin seluruh data state 'newArt' yang sudah ada
      [key]: value, // Memperbarui hanya nilai pada properti 'key' yang dituju
    });
  };
  // Fungsi asinkron untuk memilih gambar dari galeri perangkat
  const handleImagePick = async () => {
    // Meminta izin akses ke galeri media pengguna secara asinkron
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    // Mengevaluasi apakah izin ditolak oleh pengguna
    if (!permissionResult.granted) {
      // Menampilkan popup peringatan bahwa izin ditolak
      Alert.alert(
        "Izin Ditolak", // Judul popup
        "Aplikasi membutuhkan akses galeri" // Pesan popup
      );
      // Menghentikan eksekusi fungsi jika izin tidak diberikan
      return;
    }
    // Membuka galeri untuk memilih gambar dan menunggu hasilnya
    let result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // Membatasi agar hanya file gambar yang bisa dipilih
        allowsEditing: true, // Mengizinkan pengguna memotong/mengedit gambar sebelum dipilih
        aspect: [16, 9], // Mengatur rasio pemotongan gambar menjadi 16:9
        quality: 1, // Meminta gambar dengan kualitas tertinggi (1)
      });
    // Mengecek apakah pengguna benar-benar memilih gambar (tidak membatalkan)
    if (!result.canceled) {
      // Memanipulasi (mengubah ukuran dan kompresi) gambar yang dipilih
      const manipulatedResult =
        await ImageManipulator.manipulateAsync(
          result.assets[0].uri, // Mengambil URI gambar dari hasil pemilihan
          [{ resize: { width: 1920, height: 1080 } }], // Mengubah ukuran resolusi maksimal ke 1920x1080
          {
            compress: 1, // Tidak mengurangi kualitas kompresi bawaan pada tahap ini
            format: ImageManipulator.SaveFormat.JPEG, // Menyimpan format akhir sebagai JPEG
          }
        );
      // Menyimpan URI gambar hasil manipulasi ke dalam state 'image'
      setImage(manipulatedResult.uri);
    }
  };
  // Fungsi asinkron untuk memproses dan mengirim data form ke server/database
  const handleSubmit = async () => {
    // Memeriksa apakah ada salah satu field form atau gambar yang belum diisi
    if (
      !newArt.title || // Cek judul kosong
      !newArt.origin || // Cek daerah asal kosong
      !newArt.desc || // Cek deskripsi kosong
      !newArt.asalUsul || // Cek asal usul kosong
      !newArt.category.name || // Cek nama kategori belum dipilih
      !image // Cek gambar belum diunggah
    ) {
      // Menampilkan popup peringatan jika ada data yang kosong
      Alert.alert(
        "Peringatan", // Judul peringatan
        "Semua data wajib diisi" // Pesan instruksi agar diisi lengkap
      );
      // Menghentikan fungsi jika validasi gagal
      return;
    }
    // Blok try-catch untuk menangani potensi error selama proses upload dan insert
    try {
      // Mengubah state loading menjadi true untuk memunculkan indikator proses
      setLoading(true);
      // Mengambil bagian paling akhir dari URI sebagai nama file asli
      let filename =
        image.substring(image.lastIndexOf("/") + 1);
      // Memisahkan nama file berdasarkan titik untuk mendapatkan ekstensi (misal: jpg)
      const extension =
        filename.split(".").pop();
      // Mengambil nama file murni tanpa ekstensinya
      const name =
        filename.split(".").slice(0, -1).join(".");
      // Membuat nama file baru yang unik dengan menggabungkan nama, waktu saat ini, dan ekstensi
      filename =
        name + Date.now() + "." + extension;
      // Mengambil data gambar mentah dari URI perangkat pengguna
      const fileImage = await fetch(image);
      // Mengonversi data gambar mentah tersebut menjadi format ArrayBuffer agar bisa diupload
      const arrayBuffer =
        await fileImage.arrayBuffer();
      // Mengunggah ArrayBuffer gambar ke Supabase Storage pada bucket 'seni-pedia'
      const { error: uploadError } =
        await supabase.storage
          .from("seni-pedia") // Menunjuk ke bucket bernama 'seni-pedia'
          .upload(filename, arrayBuffer, { // Melakukan proses unggah file
            contentType: "image/jpeg", // Menetapkan tipe konten file sebagai JPEG
            upsert: true, // Mengizinkan penggantian file jika namanya kebetulan sama
          });
      // Memeriksa apakah terjadi kesalahan saat proses upload
      if (uploadError) {
        // Menampilkan pesan error spesifik dari Supabase ke pengguna
        Alert.alert(
          "Error Upload", // Judul error
          uploadError.message // Detail error dari Supabase
        );
        // Mematikan indikator loading
        setLoading(false);
        // Menghentikan proses submit
        return;
      }
      // Meminta URL publik dari gambar yang baru saja berhasil diunggah di Supabase
      const {
        data: { publicUrl }, // Mendestrukturisasi respons untuk langsung mengambil publicUrl
      } = supabase.storage
        .from("seni-pedia") // Mengarah ke bucket 'seni-pedia'
        .getPublicUrl(filename); // Fungsi mendapatkan URL yang bisa diakses publik
      // Memasukkan seluruh data teks dan URL gambar ke tabel 'arts' di database Supabase
      const { error } =
        await supabase
          .from("arts") // Mengarah ke tabel 'arts'
          .insert({ // Melakukan perintah insert (tambah data)
            title: newArt.title, // Mengisi kolom title
            category: newArt.category.name, // Mengisi kolom category dengan nama kategori
            image: publicUrl, // Mengisi kolom image dengan URL publik gambar
            origin: newArt.origin, // Mengisi kolom origin
            desc: newArt.desc, // Mengisi kolom desc
            asalUsul: newArt.asalUsul, // Mengisi kolom asalUsul
            createdAt: new Date().toISOString(), // Menyimpan waktu pembuatan data dalam format ISO string
          });
      // Memeriksa apakah ada error saat memasukkan data ke tabel
      if (error) {
        // Menampilkan pesan gagal terkait database
        Alert.alert(
          "Error Database", // Judul error database
          error.message // Pesan detail error database
        );
        // Mematikan indikator loading
        setLoading(false);
        // Menghentikan fungsi
        return;
      }
      // Menampilkan pesan sukses karena upload gambar dan insert data berhasil
      Alert.alert(
        "Berhasil", // Judul sukses
        "Data berhasil ditambahkan" // Pesan sukses
      );
      // Mengembalikan form state ke kondisi kosong seperti semula
      setNewArt({
        title: "", // Kosongkan title
        category: {}, // Kosongkan category
        origin: "", // Kosongkan origin
        desc: "", // Kosongkan deskripsi
        asalUsul: "", // Kosongkan asal usul
      });
      // Mengosongkan kembali state gambar yang dipilih
      setImage(null);
      // Mematikan indikator loading karena semua proses selesai
      setLoading(false);
      // Kembali ke layar/halaman sebelumnya secara otomatis
      navigation.goBack();
    } catch (error) { // Menangkap error lain yang mungkin terjadi (seperti jaringan putus)
      // Mencetak detail error ke konsol untuk keperluan debug developer
      console.log(error);
      // Menampilkan pesan error umum kepada pengguna
      Alert.alert(
        "Error", // Judul error umum
        "Gagal upload data" // Pesan fallback
      );
      // Mematikan indikator loading agar UI tidak macet
      setLoading(false);
    }
  };
  // Mulai me-render antarmuka pengguna (UI)
  return (
    // Wadah utama yang mencakup seluruh layar aplikasi
    <View style={styles.container}>
      {/* Bagian Header Aplikasi */}
      <View style={styles.header}>
        {/* Tombol yang bisa ditekan untuk memicu navigasi mundur */}
        <Pressable onPress={() => navigation.goBack()}>
          {/* Ikon panah kiri dengan warna hitam dan ukuran 24 */}
          <ArrowLeft color={colors.black} size={24} />
        </Pressable>
        {/* Wadah pembungkus teks header agar posisinya seimbang di tengah */}
        <View style={{ flex: 1, alignItems: "center" }}>
          {/* Teks judul halaman */}
          <Text style={styles.title}>
            Tambah Kesenian
          </Text>
        </View>
      </View>
      {/* Area yang bisa di-scroll untuk form pengisian data */}
      <ScrollView
        showsVerticalScrollIndicator={false} // Menyembunyikan garis scroll (scrollbar) vertikal
        contentContainerStyle={{ // Menerapkan gaya khusus untuk area konten di dalam ScrollView
          padding: 20, // Memberikan jarak dari tepi layar sebesar 20px
          gap: 15, // Memberikan jarak antar elemen dalam form sebesar 15px
          paddingBottom: 120, // Memberikan ruang ekstra di bawah agar tidak tertutup bottom bar
        }}
      >
        {/* Wadah input untuk Nama Kesenian dengan gaya border */}
        <View style={input.border}>
          {/* Elemen input untuk mengetik teks */}
          <TextInput
            placeholder="Nama Kesenian" // Teks petunjuk saat input kosong
            placeholderTextColor={colors.grey} // Mengatur warna teks petunjuk
            value={newArt.title} // Mengikat (bind) nilai input ke state newArt.title
            onChangeText={(text) => // Event saat teks diketik oleh pengguna
              handleChange("title", text) // Memanggil fungsi untuk update state 'title'
            }
            style={input.text} // Menerapkan gaya untuk teks input
          />
        </View>
        {/* Wadah input untuk Asal Daerah */}
        <View style={input.border}>
          {/* Elemen input untuk daerah asal */}
          <TextInput
            placeholder="Asal Daerah" // Teks petunjuk saat kosong
            placeholderTextColor={colors.grey} // Warna teks petunjuk abu-abu
            value={newArt.origin} // Mengikat nilai input ke state newArt.origin
            onChangeText={(text) => // Event listener ketika ada perubahan teks
              handleChange("origin", text) // Memperbarui state 'origin'
            }
            style={input.text} // Menerapkan gaya teks standar
          />
        </View>
        {/* Wadah input untuk Deskripsi, diberi gaya border dan minimal tinggi agar lebih besar */}
        <View style={[input.border, { minHeight: 150 }]}>
          {/* Input multiline untuk teks panjang (Deskripsi) */}
          <TextInput
            placeholder="Deskripsi" // Teks petunjuk
            placeholderTextColor={colors.grey} // Warna petunjuk abu-abu
            multiline // Mengizinkan teks untuk turun ke baris baru (enter)
            textAlignVertical="top" // Memaksa teks dimulai dari kiri atas, bukan tengah
            value={newArt.desc} // Mengikat nilai ke state newArt.desc
            onChangeText={(text) => // Event listener saat mengetik
              handleChange("desc", text) // Memperbarui state 'desc'
            }
            style={input.text} // Gaya font standar
          />
        </View>
        {/* Wadah input untuk Asal Usul, juga diberi minimal tinggi agar besar */}
        <View style={[input.border, { minHeight: 150 }]}>
          {/* Input multiline untuk teks panjang (Asal usul) */}
          <TextInput
            placeholder="Asal Usul" // Teks petunjuk Asal Usul
            placeholderTextColor={colors.grey} // Warna abu-abu untuk petunjuk
            multiline // Mendukung banyak baris
            textAlignVertical="top" // Mulai ngetik dari sudut kiri atas
            value={newArt.asalUsul} // Mengikat data ke state newArt.asalUsul
            onChangeText={(text) => // Listener ketika pengguna mengetik
              handleChange("asalUsul", text) // Update state 'asalUsul'
            }
            style={input.text} // Menggunakan style standar input teks
          />
        </View>
        {/* Tombol yang bisa ditekan untuk memicu pemilihan gambar */}
        <Pressable
          style={styles.uploadButton} // Menerapkan gaya tombol khusus upload
          onPress={handleImagePick} // Menjalankan fungsi handleImagePick saat diklik
        >
          {/* Teks di dalam tombol upload */}
          <Text style={styles.uploadText}>
            Pilih Gambar
          </Text>
        </Pressable>
        {/* Evaluasi bersyarat: kode dalam kurung akan dirender jika state 'image' tidak null (ada gambar) */}
        {image && (
          // Teks konfirmasi bahwa gambar sukses dipilih, warnanya primary
          <Text style={{ color: colors.primary }}>
            Gambar berhasil dipilih
          </Text>
        )}
        {/* Wadah border untuk bagian pemilihan kategori */}
        <View style={input.border}>
          {/* Judul kecil untuk section kategori seni */}
          <Text style={styles.categoryTitle}>
            Kategori Seni
          </Text>
          {/* Wadah untuk menata daftar kategori secara fleksibel (row & wrap) */}
          <View style={styles.categoryContainer}>
            {/* Melakukan iterasi/looping pada array dataCategory untuk me-render setiap pilihan */}
            {dataCategory.map((item) => {
              // Mengecek apakah kategori ini sama dengan kategori yang saat ini dipilih di state
              const active =
                item.id === newArt.category.id;
              // Mengembalikan (me-render) elemen UI tombol untuk setiap kategori
              return (
                <Pressable
                  key={item.id} // Properti wajib React sebagai penanda unik untuk setiap elemen list
                  onPress={() => // Listener ketika tombol kategori ditekan
                    handleChange("category", item) // Memperbarui state 'category' dengan item yang dipilih
                  }
                  style={[ // Menggabungkan beberapa style secara dinamis
                    styles.categoryItem, // Gaya standar untuk item kategori
                    {
                      backgroundColor: active // Memberi warna background berdasarkan status aktif
                        ? colors.primary // Jika aktif, gunakan warna tema utama
                        : "#E5E5E5", // Jika tidak, gunakan warna abu-abu muda
                    },
                  ]}
                >
                  {/* Teks nama kategori yang ada di dalam tombol */}
                  <Text
                    style={{
                      color: active // Memberi warna font secara dinamis
                        ? colors.white // Teks putih jika kategori aktif/terpilih
                        : colors.black, // Teks hitam jika tidak terpilih
                    }}
                  >
                    {item.name} {/* Menampilkan nama dari iterasi saat ini (Tari, Musik, dll) */}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      {/* Bagian baris paling bawah yang nempel di bagian bawah layar */}
      <View style={styles.bottomBar}>
        {/* Tombol utama untuk submit form */}
        <Pressable
          style={styles.button} // Gaya tombol warna utama
          onPress={handleSubmit} // Memanggil fungsi handleSubmit saat diklik
          disabled={loading} // Menonaktifkan tombol agar tak bisa diklik lagi saat proses loading
        >
          {/* Render bersyarat: Menentukan apakah menampilkan loading atau teks simpan */}
          {loading ? (
            // Jika state loading bernilai true, tampilkan animasi indikator warna putih
            <ActivityIndicator color={colors.white} />
          ) : (
            // Jika loading false, tampilkan teks biasa
            <Text style={styles.buttonText}>
              Simpan
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
};
// Mengekspor komponen AddArtForm agar bisa digunakan (di-import) oleh file/layar lain
export default AddArtForm;
// Mendeklarasikan objek stylesheet untuk komponen utama menggunakan StyleSheet.create
const styles = StyleSheet.create({
  // Gaya untuk wadah utama layar
  container: {
    flex: 1, // Memenuhi seluruh ruang vertikal layar
    backgroundColor: colors.background, // Menerapkan warna latar belakang dari tema
  },
  // Gaya untuk wadah header/navigasi bagian atas
  header: {
    flexDirection: "row", // Menyusun elemen header secara horizontal (kiri ke kanan)
    alignItems: "center", // Menyelaraskan item di tengah secara vertikal
    paddingHorizontal: 20, // Memberi jarak tepi kiri dan kanan 20 piksel
    paddingTop: 20, // Memberi jarak dari bagian paling atas sebesar 20 piksel
    paddingBottom: 10, // Memberi jarak dari bawah header sebesar 10 piksel
  },
  // Gaya untuk tulisan judul di header
  title: {
    fontSize: 18, // Ukuran font 18
    fontFamily: "Serif-Bold", // Menggunakan jenis font Serif tebal kustom
    color: colors.primary, // Menggunakan warna primer tema
  },
  // Gaya untuk teks judul kecil "Kategori Seni"
  categoryTitle: {
    marginBottom: 10, // Memberi jarak bagian bawah 10 piksel dengan list tombol kategori
    color: colors.grey, // Menggunakan warna font abu-abu
    fontSize: 14, // Ukuran font 14
  },
  // Gaya untuk wadah kumpulan tombol kategori
  categoryContainer: {
    flexDirection: "row", // Elemen kategori berjejer mendatar
    flexWrap: "wrap", // Jika baris sudah penuh, elemen akan turun ke baris bawahnya
    gap: 10, // Memberikan celah/jarak sejauh 10 piksel antara tiap tombol kategori
  },
  // Gaya untuk masing-masing tombol kategori individu
  categoryItem: {
    paddingHorizontal: 15, // Memberi spasi horizontal (kiri-kanan) di dalam tombol 15px
    paddingVertical: 10, // Memberi spasi vertikal (atas-bawah) di dalam tombol 10px
    borderRadius: 20, // Membuat sudut tombol membulat penuh seperti pil
  },
  // Gaya untuk area putih menempel di bawah layar (tempat tombol Simpan berada)
  bottomBar: {
    padding: 20, // Memberikan bantalan jarak sejauh 20 piksel ke segala arah
    borderTopWidth: 1, // Menambahkan garis batas (border) tipis sebesar 1 piksel di bagian atas
    borderColor: "#EEEEEE", // Memberikan warna abu-abu sangat muda pada garis batas atas
    backgroundColor: colors.background, // Memastikan warna latarnya sama dengan background tema
  },
  // Gaya untuk tombol utama "Simpan"
  button: {
    backgroundColor: colors.primary, // Memblok tombol dengan warna primer tema
    padding: 15, // Memberi jarak/ruang di dalam tombol sebesar 15 piksel
    borderRadius: 12, // Membuat sisi tombol melengkung halus
    alignItems: "center", // Memastikan teks/indikator di dalamnya berada persis di tengah
  },
  // Gaya untuk teks di dalam tombol "Simpan"
  buttonText: {
    color: colors.white, // Membuat teks berwarna putih
    fontSize: 16, // Ukuran font dibuat sedikit lebih besar yaitu 16
    fontFamily: "Serif-Bold", // Memakai font Serif kustom agar terlihat tegas
  },
  // Gaya untuk tombol "Pilih Gambar"
  uploadButton: {
    backgroundColor: colors.primary, // Menerapkan background warna primer tema
    padding: 15, // Ruang isi dalam tombol 15px
    borderRadius: 10, // Lengkungan sudut 10px
    alignItems: "center", // Menjadikan teks center secara horizontal
  },
  // Gaya untuk teks dalam tombol "Pilih Gambar"
  uploadText: {
    color: colors.white, // Warna teks putih
    fontWeight: "bold", // Menjadikan teks tebal bawaan (tanpa kustom font)
  },
});
// Mendeklarasikan objek StyleSheet tersendiri khusus untuk komponen-komponen TextInput form
const input = StyleSheet.create({
  // Gaya bingkai kotak untuk membungkus TextInput
  border: {
    borderWidth: 1, // Ketebalan garis pinggir adalah 1 piksel
    borderColor: "#D9D9D9", // Warna garis bingkai abu-abu terang
    borderRadius: 12, // Sudut kotak input melengkung 12 piksel
    padding: 14, // Bantalan ruang kosong antara kotak dan tulisan sebesar 14 piksel
  },
  // Gaya murni untuk teks yang diketik di dalam input
  text: {
    padding: 0, // Menghilangkan padding bawaan Android pada TextInput
    color: colors.black, // Mengatur warna tulisan pengguna menjadi hitam
    fontSize: 14, // Ukuran standar untuk teks input sebesar 14
  },
});