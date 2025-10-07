import { Image, StyleSheet, Text, View } from "react-native";

const TopBarMenu = () => {
  return (
    <View style={styles.container}>
      <View style={styles.chapter}>
        <Image
          source={require("@/assets/icons/travel.png")}
          style={styles.icon}
        />
        <Text style={styles.text}>Travel</Text>
      </View>
      <View style={styles.chapter}>
        <Image
          source={require("@/assets/icons/delivery.png")}
          style={styles.icon}
        />

        <Text style={styles.text}>Delivery</Text>
      </View>
      <View style={styles.chapter}>
        <Image
          source={require("@/assets/icons/gift.png")}
          style={styles.icon}
        />

        <Text style={styles.text}>Bonuses</Text>
      </View>
      <View style={styles.chapter}>
        <Image
          source={require("@/assets/icons/support.png")}
          style={styles.icon}
        />

        <Text style={styles.text}>Support</Text>
      </View>
    </View>
  );
};

export default TopBarMenu;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-around',
    flexDirection: "row",
    height: 67,
    gap: 4,
  },
  chapter: {
    flexDirection: "column",
    alignItems: "center",
    padding: 10,
    gap: 4
  },
  icon: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  text: {
    color: "#fff",
    fontSize: 14,
    fontFamily: 'inter',
    fontWeight: '500'
  },
});
