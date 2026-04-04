import { View, Text, ImageBackground, StyleSheet } from "react-native";
import { colors } from "../../assets/theme";
const ItemVertical = ({ item }) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.image}
        imageStyle={styles.imageRadius}
        source={{ uri: item.image }}
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </ImageBackground>
    </View>
  );
};
export default ItemVertical;
const styles = StyleSheet.create({
  container: {
    height: 140,
  },
  image: {
    height: "100%",
  },
  imageRadius: {
    borderRadius: 12,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 10,
  },
  title: {
    color: colors.white,
    fontSize: 16,
    fontFamily: "Serif-Bold",
  },
});