// Import komponen dari React Native
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from "react-native";
// Import hook navigation
import { useNavigation } from "@react-navigation/native";
// Import warna
import { colors } from "../../assets/theme";
// Komponen ItemVertical
const ItemVertical = ({ item }) => {
  // Mengambil navigation
  const navigation = useNavigation();
  return (
    // Touchable agar bisa diklik
    <TouchableOpacity onPress={() => navigation.navigate("Detail", { item })}>
      {/* Container utama */}
      <View style={styles.container}>
        {/* Gambar background */}
        <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={styles.imageRadius}>
          {/* Overlay */}
          <View style={styles.overlay}>
            {/* Judul */}
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
};
// Export komponen
export default ItemVertical;
// Style
const styles = StyleSheet.create({
  container: { 
    height: 140 
  },
  image: { 
    height: "100%" 
  }, 
  imageRadius: {
    borderRadius: 12,
  },
  overlay: { 
    flex: 1, 
    justifyContent: "flex-end", 
    padding: 10 },
  title: { 
    color: colors.white, 
    fontFamily: "Serif-Bold" 
  }, // style text
});