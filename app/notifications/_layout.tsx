import NotificationNavigationPanel from "@/components/Notifications/NotificationNavigationPanel";
import NotificationTopBar from "@/components/Notifications/NotificationTopBar";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function NotificationsLayout() {
  return (
    <View style={styles.container}>
      <NotificationTopBar />
      <NotificationNavigationPanel />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        <Tabs.Screen name="index" />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingTop: 60,
  },
});
