import { StyleSheet, Text, View } from "react-native";

const DeliveryNotifications = () => {
  return (
    <View style={styles.content}>
      <Text style={styles.text}>Delivery</Text>
    </View>
  );
};

export default DeliveryNotifications;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 16,
    backgroundColor: "black",
  },
  text: {
    color: "white",
    fontSize: 18,
  },
});
