import { usePathname, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const NotificationNavigationPanel = () => {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { name: "All", route: "/notifications" },
    { name: "Payments", route: "/notifications/payments" },
    { name: "System", route: "/notifications/system" },
    { name: "Delivery", route: "/notifications/delivery" },
    { name: "Travel", route: "/notifications/travel" },
  ];

  const isActive = (route: string) => {
    if (route === "/notifications") {
      return pathname === "/notifications";
    }
    return pathname === route;
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => router.push(tab.route as any)}
          >
            <Text
              style={[
                styles.tabText,
                isActive(tab.route) && styles.activeTabText,
              ]}
            >
              {tab.name}
            </Text>
            {isActive(tab.route) && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.divider} />
    </View>
  );
};

export default NotificationNavigationPanel;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    position: "relative",
  },
  tabText: {
    color: "#AEAEAE",
    fontSize: 14,
    fontWeight: "500",
  },
  activeTabText: {
    color: "#FE5900",
  },
  activeIndicator: {
    position: "absolute",
    bottom: -13,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#FE5900",
    borderRadius: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#333",
    marginTop: 12,
  },
});
