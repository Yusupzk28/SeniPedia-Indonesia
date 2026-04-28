// Import komponen React Native
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// Import SafeAreaView
import { SafeAreaView } from "react-native-safe-area-context";
// Import warna
import { colors } from "../../assets/theme";
// Komponen Profile
const Profile = () => {
  return (
    // Container utama
    <SafeAreaView style={styles.container}>
      {/* Box profile */}
      <View style={styles.profileBox}>
        {/* Foto profil */}
        <Image
          source={require("../../assets/profile.jpg")}
          style={styles.image}
        />
        {/* Nama */}
        <Text style={styles.name}>Yusup ZK</Text>
        {/* Statistik */}
        <View style={styles.stats}>
          <View style={styles.item}>
            <Text style={styles.number}>5</Text>
            <Text>Favorit</Text>
          </View>
        </View>
        {/* Tombol */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
// Export Komponen
export default Profile;
// Style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  profileBox: { 
    alignItems: "center", 
    gap: 12 
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 60,
  },
  name: {
    fontSize: 18,
    fontFamily: "Serif-Bold",
    color: colors.primary,
  },
  stats: { 
    flexDirection: "row", 
    gap: 40 
  },
  item: { 
    alignItems: "center" 
  },
  number: { 
    fontWeight: "bold" 
  },
  button: {
    marginTop: 20,
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});