import { StyleSheet, Text, View } from "react-native";

const SystemNotifications = () => {
  return (
    <View style={styles.content}>
      <Text style={styles.text}>System</Text>
    </View>
  );
};

export default SystemNotifications;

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
