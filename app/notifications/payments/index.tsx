import { StyleSheet, Text, View } from "react-native";

const PaymentsNotifications = () => {
  return (
    <View style={styles.content}>
      <Text style={styles.text}>Payments</Text>
    </View>
  );
};

export default PaymentsNotifications;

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
