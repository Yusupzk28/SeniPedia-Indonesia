// Import komponen UI dasar dari React Native
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// Import SafeAreaView agar tampilan aman dari notch / status bar
import { SafeAreaView } from "react-native-safe-area-context";
// Import warna dari file theme
import { colors } from "../../assets/theme";
// Komponen Profile
const Profile = () => {
  // Function untuk handle tombol edit profile
  const handleEditProfile = () => {
	// menampilkan log di console
    console.log("Edit Profile clicked"); 
  };
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* Box profil */}
      <View style={styles.profileBox}>
        {/* Menampilkan gambar profile dari local asset */}
        <Image
		      // ambil gambar lokal
          source={require("../../assets/profile.jpg")} 
          style={styles.image} // style gambar
        />
        {/* Nama user */}
        <Text style={styles.name}>Yusup ZK</Text>
        {/* Statistik */}
        <View style={styles.stats}>
          {/* Item statistik */}
          <View style={styles.item}>
            {/* Jumlah favorit */}
            <Text style={styles.number}>5</Text>
            <Text>Favorit</Text>
          </View>
        </View>
        {/* Tombol */}
        <TouchableOpacity 
          style={styles.button} 
		      // ketika ditekan jalankan function
          onPress={handleEditProfile} 
        >
          {/* Teks tombol */}
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
// Export komponen agar bisa digunakan di file lain
export default Profile;
// StyleSheet untuk styling komponen
const styles = StyleSheet.create({
  // Container utama
  container: {
    flex: 1, 
    backgroundColor: colors.background, 
    justifyContent: "center", 
    alignItems: "center", 
  },
  // Box profil
  profileBox: {
    alignItems: "center",
    gap: 12,
  },
  // Style gambar profile
  image: {
    width: 110,
    height: 110, 
    borderRadius: 60,
  },
  // Style nama user
  name: {
    fontSize: 18,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  // Container statistik
  stats: {
    flexDirection: "row",
    gap: 40,
    marginTop: 10,
  },
  // Item statistik
  item: {
    alignItems: "center",
  },
  // Angka statistik
  number: {
    fontWeight: "bold",
    fontSize: 16,
  },
  // Style tombol
  button: {
    marginTop: 20,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  // Style teks tombol
  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});