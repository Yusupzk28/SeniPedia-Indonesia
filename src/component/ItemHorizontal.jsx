import { View, Text, ImageBackground, StyleSheet } from "react-native";
import { Heart } from "lucide-react-native";
import { colors } from "../../assets/theme";
const ItemHorizontal = ({ item }) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.image}
        imageStyle={styles.imageRadius}
        source={{ uri: item.image }}
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>{item.title}</Text>
          <Heart color="white" />
        </View>
      </ImageBackground>
    </View>
  );
};
export default ItemHorizontal;
const styles = StyleSheet.create({
  container: {
    marginRight: 15,
    marginVertical: 5,
  },
  image: {
    height: 180,
    width: 300,
  },
  imageRadius: {
    borderRadius: 15,
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 15,
  },
  title: {
    color: colors.white,
    fontSize: 18,
    fontFamily: "Serif-Bold",
  },
});