// Import React dan hooks (useState, useRef, useEffect)
import React, { useState, useRef, useEffect } from "react";
// Import komponen-komponen dasar React Native
import { View, Text, StyleSheet, TextInput, Animated, Dimensions, ActivityIndicator, } from "react-native";
// Import komponen area aman dan hook pengukur insets notch layar
import { SafeAreaView, useSafeAreaInsets, } from "react-native-safe-area-context";
// Import ikon Search dari lucide
import { Search } from "lucide-react-native";
// Import tema warna aplikasi
import { colors } from "../../assets/theme";
// Import file data statis kategori
import { categories } from "../data/categories";
// Import komponen kustom (Kategori, Card Horizontal, Card Vertikal)
import ItemCategory from "../component/ItemCategory";
import ItemHorizontal from "../component/ItemHorizontal";
import ItemVertical from "../component/ItemVertical";
// Import instance axios API
import api from "../services/api";
// Mengambil lebar layar device yang digunakan saat ini
const { width } = Dimensions.get("window");
// Menentukan lebar spesifik untuk card horizontal
const ITEM_WIDTH = 250;
// Menentukan jarak (margin/padding) antar card horizontal
const SPACING = 15;
// Deklarasi fungsi komponen utama Home
const Home = () => {
  // State untuk menyimpan teks pencarian, nilai awal string kosong
  const [search, setSearch] = useState("");
  // State untuk melacak kategori terpilih, defaultnya "Semua"
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  // State untuk menyimpan daftar data kesenian dari API
  const [artData, setArtData] = useState([]);
  // State untuk indikator loading, nilai awal true (masih loading)
  const [loading, setLoading] = useState(true);
  // Hook untuk mendapatkan ukuran poni (notch) / status bar layar
  const insets = useSafeAreaInsets();
  // Reference animasi untuk melacak posisi scroll vertikal (Y)
  const scrollY = useRef(new Animated.Value(0)).current;
  // Reference animasi untuk melacak posisi scroll horizontal (X)
  const scrollX = useRef(new Animated.Value(0)).current;
  // Variabel pengukur tinggi header dinamis ditambah insets atas
  const HEADER_HEIGHT = 110 + insets.top;
  // Fungsi async untuk mengambil data kesenian dari server API
  const getArtData = async () => {
    // Mencoba blok kode untuk request API
    try {
      // Memanggil endpoint '/art' menggunakan method GET
      const response = await api.get("/art");
      // Memasukkan hasil respons (data array) ke dalam state artData
      setArtData(response.data);
      // Mengubah loading menjadi false karena data sudah berhasil diambil
      setLoading(false);
    // Menangkap apabila terjadi error
    } catch (error) {
      // Print pesan error ke konsol
      console.log(error);
    }
  };
  // useEffect akan dipanggil hanya sekali setelah komponen mount (array kosong)
  useEffect(() => {
    // Mengeksekusi fetch data
    getArtData();
  }, []);
  // Membatasi nilai animasi scrollY agar tidak melebihi tinggi header dan tidak kurang dari 0
  const diffClampY = Animated.diffClamp(scrollY, 0, HEADER_HEIGHT);
  // Menerjemahkan posisi Y ke gerakan naik/turun header
  const headerY = diffClampY.interpolate({
    // Input pergerakan scroll (dari 0 sampai sejauh HEADER_HEIGHT)
    inputRange: [0, HEADER_HEIGHT],
    // Mengubah rentang input menjadi pergeseran negatif (header terangkat/hilang ke atas)
    outputRange: [0, -HEADER_HEIGHT],
  });
  // Melakukan filtrasi terhadap artData sesuai kategori dan pencarian
  const filteredData = artData.filter((item) => {
    // Mengecek apakah kategori cocok. Jika state "Semua", maka anggap cocok (true)
    const matchCategory =
      selectedCategory !== "Semua"
        ? item.category === selectedCategory
        : true;
    // Mengecek apakah judul item mengandung kata dari kolom search (huruf kecil semua agar case-insensitive)
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    // Mengembalikan item yang memenuhi kedua kondisi
    return matchCategory && matchSearch;
  });
  // Tampilan komponen
  return (
    // Pembungkus SafeArea
    <SafeAreaView style={styles.container}>
      {/* HEADER dengan animasi pergerakan translateY */}
      <Animated.View
        style={[
          // Menggabungkan gaya statis dan dinamis
          styles.header,
          {
            // Padding dinamis agar konten tidak tertutup status bar + jarak 10px
            paddingTop: insets.top + 10,
            // Animasi mengangkat atau menurunkan header
            transform: [{ translateY: headerY }],
          },
        ]}
      >
        {/* Teks judul utama aplikasi */}
        <Text style={styles.title}>SeniPedia Indonesia</Text>
        {/* Teks sub-judul aplikasi */}
        <Text style={styles.subtitle}>
          Jelajahi Seni Nusantara
        </Text>
        {/* Pembungkus kolom pencarian */}
        <View style={styles.searchBox}>
          {/* Ikon kaca pembesar warna abu */}
          <Search size={18} color={colors.grey} />
          {/* Kolom input ketikan untuk mencari data */}
          <TextInput
            // Teks bayangan sebelum diketik
            placeholder="Cari seni..."
            // Gaya input teks
            style={styles.input}
            // Value diikat ke dalam state search
            value={search}
            // Mengubah state search saat pengguna mengetik
            onChangeText={setSearch}
          />
        </View>
      </Animated.View>
      {/* Area konten yang bisa di-scroll secara vertikal */}
      <Animated.ScrollView
        // Sembunyikan scrollbar
        showsVerticalScrollIndicator={false}
        // Memberi jarak atas yang dinamis menyesuaikan tinggi header, dikurang 40 agar pas
        contentContainerStyle={{
          paddingTop: HEADER_HEIGHT - 40,
        }}
        // Event pendeteksi scroll untuk mengisi nilai scrollY secara realtime dengan Native Driver untuk performa tinggi
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        {/* Pengkondisian: Jika state loading true, tampilkan indikator loading, jika false tampilkan konten */}
        {loading ? (
          // Lingkaran loading yang berputar
          <ActivityIndicator
            // Ukuran besar
            size="large"
            // Warna loading primer
            color={colors.primary}
            // Beri margin atas agar posisinya turun ke tengah layar
            style={{ marginTop: 40 }}
          />
        ) : (
          // Fragment pembungkus konten jika data siap
          <>
            {/* List horizontal menampilkan item kesenian bergeser */}
            <Animated.FlatList
              // Data sumber diambil penuh dari artData (belum dipengaruhi filter pencarian)
              data={artData}
              // List menyamping (horizontal)
              horizontal
              // Sembunyikan scrollbar bawah
              showsHorizontalScrollIndicator={false}
              // Memberikan kunci/id berupa string untuk tiap item
              keyExtractor={(item) => item.id.toString()}
              // Membuat list otomatis berhenti pass di satu card tiap kali bergeser
              snapToInterval={ITEM_WIDTH + SPACING}
              // Percepatan pengereman scroll agar snap-nya terasa tajam
              decelerationRate="fast"
              // Padding kanan-kiri yang presisi agar satu item tepat berada di posisi tengah layar (center)
              contentContainerStyle={{
                paddingHorizontal: (width - ITEM_WIDTH) / 2,
              }}
              // Melacak event pergerakan X dan mengisinya ke state animasi scrollX
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: true }
              )}
              // Fungsi memanggil / merender UI tiap item
              renderItem={({ item, index }) => {
                // Rentang input untuk memprediksi item mana yang berada di tengah, sebelumnya, dan selanjutnya
                const inputRange = [
                  (index - 1) * (ITEM_WIDTH + SPACING),
                  index * (ITEM_WIDTH + SPACING),
                  (index + 1) * (ITEM_WIDTH + SPACING),
                ];
                // Interpolasi skala: item di tengah berukuran normal(1), item disampingnya mengecil (0.85)
                const scale = scrollX.interpolate({
                  inputRange,
                  outputRange: [0.85, 1, 0.85],
                });
                // Interpolasi transparansi: item di tengah solid(1), sekitarnya pudar (0.5)
                const opacity = scrollX.interpolate({
                  inputRange,
                  outputRange: [0.5, 1, 0.5],
                });
                // Mengembalikan komponen card horizontal dengan animasi transform dan opacity
                return (
                  <ItemHorizontal
                    // Passing seluruh objek item
                    item={item}
                    // Menerapkan gaya khusus animasi ke komponen
                    style={{
                      // Lebar statis
                      width: ITEM_WIDTH,
                      // Jarak margin statis
                      marginRight: SPACING,
                      // Animasi memperbesar/kecil (scaling)
                      transform: [{ scale }],
                      // Animasi memudarkan (opacity)
                      opacity,
                    }}
                  />
                );
              }}
            />
            {/* Area scroll menyamping untuk kategori */}
            <Animated.ScrollView
              // Arah scroll menyamping
              horizontal
              // Menyembunyikan bar penunjuk scroll
              showsHorizontalScrollIndicator={false}
            >
              {/* Me-loop array kategori dan menampilkannya sebagai tombol */}
              {categories.map((item) => (
                <ItemCategory
                  // Key id
                  key={item.id}
                  // Objek item kategori dilempar
                  item={item}
                  // Mengirimkan nama kategori aktif untuk pewarnaan
                  selected={selectedCategory}
                  // Mengubah state parent selectedCategory jika di-klik
                  onPress={() =>
                    setSelectedCategory(item.name)
                  }
                />
              ))}
            </Animated.ScrollView>
            {/* Pembungkus hasil list daftar vertikal (yang sudah di filter) */}
            <View style={styles.list}>
              {/* Loop/map hasil data yang sudah disaring di atas */}
              {filteredData.map((item) => (
                <ItemVertical
                  // Key string id unik
                  key={item.id}
                  // Melemparkan data dari array untuk ditampikan pada list vertikal
                  item={item}
                />
              ))}
            </View>
          </>
        )}
      </Animated.ScrollView>
    </SafeAreaView>
  );
};
// Ekspor komponen Home
export default Home;
// Penulisan Style
const styles = StyleSheet.create({
  // Container layar aplikasi
  container: {
    // Memenuhi ruang vertikal/horizontal seutuhnya
    flex: 1,
    // Latar belakang utama
    backgroundColor: colors.background,
  },
  // Bagian Header yang akan di-animasikan naik-turun
  header: {
    // Posisi mengambang menempel pada layar
    position: "absolute",
    // Menempel di atas
    top: 0,
    // Menempel ke tepi kiri
    left: 0,
    // Menempel ke tepi kanan
    right: 0,
    // Padding ruang kosong pinggiran
    paddingHorizontal: 20,
    // Padding ruang bagian bawah header
    paddingBottom: 15,
    // Warna background disamakan dengan body biar senada
    backgroundColor: colors.background,
    // Membuat header berada di layer tumpukan teratas
    zIndex: 10,
  },
  // Teks judul aplikasi
  title: {
    // Ukuran besar
    fontSize: 22,
    // Jenis font
    fontFamily: "Serif-Bold",
    // Warna utama (primer)
    color: colors.primary,
  },
  // Teks slogan/subtitle
  subtitle: {
    // Warna abu-abu
    color: colors.grey,
  },
  // Kotak pencarian
  searchBox: {
    // Menyusun posisi icon dan input menyamping
    flexDirection: "row",
    // Latar belakang putih kontras
    backgroundColor: colors.white,
    // Padding/ruang dalam
    padding: 10,
    // Sudut tumpul
    borderRadius: 10,
    // Margin menjauh dari teks di atasnya
    marginTop: 10,
  },
  // Komponen input field text
  input: {
    // Mengisi/memakan seluruh sisa jarak yang ada pada row
    flex: 1,
  },
  // Container list vertikal
  list: {
    // Padding sekeliling
    padding: 20,
    // Memberikan spasi seragam antar komponen di dalamnya sebesar 10px
    gap: 10,
  },
});