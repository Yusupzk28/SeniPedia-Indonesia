// Import React
import React from "react";
// Import komponen React Native + Animated
import { Text, ImageBackground, StyleSheet, Animated, View, } from "react-native";
// Import icon heart
import { Heart } from "lucide-react-native";
// Import warna
import { colors } from "../../assets/theme";
// Komponen ItemHorizontal
const ItemHorizontal = ({ item, style }) => {
  return (
    // Animated container biar bisa diberi animasi
    <Animated.View style={[styles.container, style]}>
      {/* Gambar background */}
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.image}
        imageStyle={styles.radius}
      >
        {/* Overlay isi */}
        <View style={styles.overlay}>
          {/* Judul */}
          <Text style={styles.title}>{item.title}</Text>
          {/* Icon favorit */}
          <Heart color="white" />
        </View>
      </ImageBackground>
    </Animated.View>
  );
};
// Export komponen
export default ItemHorizontal;
// Style
const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  image: {
    width: 250,
    height: 170,
  },
  radius: {
    borderRadius: 12,
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 10,
  },
  title: {
    color: colors.white,
    fontSize: 16,
    fontFamily: "Serif-Bold",
  },
});