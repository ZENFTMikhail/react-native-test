import { StyleSheet, Text, View } from "react-native";

const TravelNotifications = () => {
  return (
    <View style={styles.content}>
      <Text style={styles.text}>Travel</Text>
    </View>
  );
};

export default TravelNotifications;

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
