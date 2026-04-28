// Import komponen UI dari React Native
import {  View, Text, StyleSheet, ImageBackground, ScrollView, } from "react-native";
// Import SafeAreaView agar tidak tertutup notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Import warna dari theme
import { colors } from "../../assets/theme";
// Komponen Detail menerima parameter route dari navigation
const Detail = ({ route }) => {
  // Mengambil data item yang dikirim dari Home melalui navigation
  const { item } = route.params;
  // Validasi jika item tidak ada (menghindari error)
  if (!item) {
    return (
      // SafeAreaView sebagai container utama
      <SafeAreaView style={styles.container}>
        {/* Menampilkan pesan error */}
        <Text style={styles.errorText}>Data tidak ditemukan</Text>
      </SafeAreaView>
    );
  }
  return (
    // Container utama agar aman dari notch
    <SafeAreaView style={styles.container}>
      {/* ScrollView agar konten bisa di-scroll */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ImageBackground untuk menampilkan gambar utama */}
        <ImageBackground
          // Mengambil gambar dari URL
          source={{ uri: item.image }}
          // Menggunakan style image
          style={styles.image}
        >
          {/* Overlay untuk efek gelap */}
          <View style={styles.overlay}>
            {/* Menampilkan judul */}
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </ImageBackground>
        {/* Container isi konten */}
        <View style={styles.content}>
          {/* Menampilkan kategori */}
          <Text style={styles.category}>
            Kategori: {item.category}
          </Text>
          {/* Box informasi */}
          <View style={styles.infoBox}>
            {/* Label */}
            <Text style={styles.label}>Asal Daerah</Text>
            {/* Value */}
            <Text style={styles.value}>
              {item.origin || "Tidak diketahui"}
            </Text>
          </View>
          {/* Section Deskripsi */}
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          {/* Isi deskripsi */}
          <Text style={styles.desc}>
            {item.desc || "Belum ada deskripsi"}
          </Text>
          {/* Section Asal Usul */}
          <Text style={styles.sectionTitle}>Asal Usul</Text>
          {/* Isi asal usul */}
          <Text style={styles.desc}>
            {item.asalUsul || "Belum ada informasi"}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Export komponen 
export default Detail;
// Style
const styles = StyleSheet.create({
  container: {
    flex: 1,                         
    backgroundColor: colors.background, 
  },
  image: {
    height: 250,        
    justifyContent: "flex-end",     
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)", 
    padding: 15,                         
  },
  title: {
    color: colors.white,            
    fontSize: 22,                 
    fontFamily: "Serif-Bold",       
  },
  content: {
    padding: 20,                    
    gap: 12,                       
  },
  category: {
    fontWeight: "bold",            
    color: colors.primary,         
  },
  infoBox: {
    backgroundColor: colors.white, 
    padding: 15,                   
    borderRadius: 10,          
    marginTop: 10,          
    gap: 5,                  
    elevation: 2,                
  },
  label: {
    fontSize: 12,              
    color: colors.grey,         
  },
  value: {
    fontSize: 14,               
    fontWeight: "bold",          
  },
  sectionTitle: {
    marginTop: 15,               
    fontSize: 16,                
    fontWeight: "bold",         
    color: colors.primary,      
  },
  desc: {
    color: colors.black,         
    lineHeight: 22,            
    textAlign: "justify",       
  },
  errorText: {
    textAlign: "center",         
    marginTop: 20,               
    color: "red",               
  },
});