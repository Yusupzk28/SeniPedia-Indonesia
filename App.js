// Mengimpor komponen utama dari React Native
import { 
  View, Text, StyleSheet, ScrollView, ImageBackground, TextInput, } from "react-native";
// SafeAreaView digunakan agar konten tidak tertutup oleh status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Mengimpor warna dan font custom
import { colors, fontType } from "./assets/theme";
// Hook untuk load font sebelum UI ditampilkan
import { useFonts } from "expo-font";
// Mengimpor icon
import { Search, Heart } from "lucide-react-native";

// Komponen utama
export default function App() {
  // Menggunakan hook useFonts untuk memuat font custom
  const [loaded] = useFonts(fontType);
  // Jika font belum siap, maka tidak menampilkan apapun
  if (!loaded) return null;
  // Return UI aplikasi
  return (
    // SafeAreaView agar UI aman dari notch/status bar
    <SafeAreaView style={styles.container}>

      // ScrollView utama agar semua konten bisa discroll
      <ScrollView>

        // Menampilkan judul aplikasi
        <View style={styles.header}>
          <Text style={styles.title}>SeniPedia Indonesia</Text>
          <Text style={styles.subtitle}>Jelajahi Seni Nusantara</Text>
        </View>

        // Input pencarian
        <View style={styles.searchBox}>
          
          // Icon search
          <Search size={18} color={colors.grey} />

          // Input untuk mengetik pencarian
          <TextInput placeholder="Cari seni..." style={styles.input} />
        </View>

        // Menampilkan konten utama
        <View style={styles.featured}>
          <ImageBackground
            style={styles.featuredImage}
            imageStyle={{ borderRadius: 15 }}
            source={{
              uri: "https://visitpare.com/wp-content/uploads/2022/12/Tari-Saman-768x403.jpg",
            }}
          >

            // Overlay untuk teks dan icon
            <View style={styles.overlay}>
              <Text style={styles.featuredTitle}>Tari Saman</Text>

              // Icon favorit
              <Heart color="white" />
            </View>
          </ImageBackground>
        </View>

        // List kategori seni
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>

          // Mapping array menjadi komponen
          {["Tari", "Musik", "Lukisan", "Batik", "Wayang"].map((item, i) => (
            <View key={i} style={styles.category}>
              <Text style={styles.categoryText}>{item}</Text>
            </View>
          ))}

        </ScrollView>

        // Daftar konten seni
        <View style={styles.list}>

          // CARD 1
          <View style={styles.card}>
            <ImageBackground
              style={styles.cardImage}
              imageStyle={{ borderRadius: 12 }}
              source={{
                uri: "https://2.bp.blogspot.com/-ArJMndyixiQ/Upg-tjoy00I/AAAAAAAAAFk/LBJIA4U9Yr8/s1600/udjo8.jpg",
              }}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardTitle}>Angklung</Text>
              </View>
            </ImageBackground>
          </View>

          // CARD 2
          <View style={styles.card}>
            <ImageBackground
              style={styles.cardImage}
              imageStyle={{ borderRadius: 12 }}
              source={{
                uri: "https://www.lines.id/wp-content/uploads/2022/10/Motif-Batik.jpg",
              }}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardTitle}>Batik Nusantara</Text>
              </View>
            </ImageBackground>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}