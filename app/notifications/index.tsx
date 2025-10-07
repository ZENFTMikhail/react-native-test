import NotificationsAll from "@/components/Notifications/NotificationAll";
import { StyleSheet, View } from "react-native";

const Notifications = () => {
    return (
        <View style={styles.container}>
          <NotificationsAll />
        </View>
    )
}

export default Notifications

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingTop: 20

  },
});