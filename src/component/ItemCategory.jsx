import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../../assets/theme";
const ItemCategory = ({ item, selected, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          styles.container,
          {
            backgroundColor:
              selected === item.name ? colors.primary : colors.secondary,
          },
        ]}
      >
        <Text style={styles.text}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );
};
export default ItemCategory;
const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 20,
  },
  text: {
    color: "black",
    fontWeight: "bold",
  },
});