import { Image, StyleSheet, Text, View } from "react-native";

const NotificationTopBar = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/icons/arr.png")}
        style={styles.leftIcon}
      />
      <Text style={styles.title}>Notifications</Text>
      <Image
        source={require("@/assets/icons/notifications.png")}
        style={styles.rightIcon}
      />
    </View>
  );
};

export default NotificationTopBar;

const styles = StyleSheet.create({
  container: {
    height: 57,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  title: {
    color: "white",
    fontSize: 21,
    fontWeight: "600",
    textAlign: "center",
  },
  leftIcon: {
    width: 26,
    height: 26,
    zIndex: 1,
  },
  rightIcon: {
    width: 22,
    height: 22,
    zIndex: 1,
  },
});
