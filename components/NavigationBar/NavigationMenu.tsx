import { usePathname, useRouter } from "expo-router";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const NavigationMenu = () => {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    {
      id: 1,
      name: "Home",
      icon: require("@/assets/icons/home.png"),
      route: "/",
    },
    {
      id: 2,
      name: "Payments",
      icon: require("@/assets/icons/arrows.png"),
      route: "/payments",
    },
    {
      id: 3,
      name: "History",
      icon: require("@/assets/icons/history.png"),
      route: "/history",
    },
    {
      id: 4,
      name: "Notification",
      icon: require("@/assets/icons/notifications.png"),
      route: "/notifications",
    },
    {
      id: 5,
      name: "Chats",
      icon: require("@/assets/icons/chats.png"),
      route: "/chats",
    },
  ];

  const isActive = (route: string) => pathname === route;

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.navItem,
              isActive(item.route) && styles.activeNavItem,
            ]}
            onPress={() => router.push(item.route as any)}
          >
            <Image
              source={item.icon}
              style={[
                styles.icon,
                { tintColor: isActive(item.route) ? "#FE5900" : "#fff" },
              ]}
            />
            <Text
              style={[
                styles.label,
                { color: isActive(item.route) ? "#FE5900" : "#fff" },
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(0, 0, 0, 1)",
    paddingBottom: Platform.OS === "ios" ? 30 : 40,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 57,
    paddingHorizontal: 10,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeNavItem: {
    backgroundColor: "rgba(0, 0, 0, 1)",
  },
  icon: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
  },
});

export default NavigationMenu;
