import { Image, StyleSheet, Text, View } from "react-native";

export interface TransactionViewProps {
  image: string; 
  name: string;
  amount: string;
  type: string;
  date: string;
  circleColor: string;
}

const avatar: { [key: string]: any } = {
  avatar: require("@/assets/icons/Avatar.png"),
  netflix: require("@/assets/icons/netflix.png"),
  starbaks: require("@/assets/icons/starbaks.png"),
};

const TransactionView = ({
  image,
  name,
  amount,
  type,
  date,
  circleColor
}: TransactionViewProps) => {
  const imageSource = avatar[image] || avatar.avatar;

  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.image} resizeMode="cover" />

      <View style={styles.content}>
        <View style={styles.firstRow}>
          <Text style={styles.name}>
            {name}
          </Text>
          <Text
            style={styles.amount}>
            {amount}
          </Text>
        </View>

        <View style={styles.secondRow}>
            <View style={[styles.circle, {backgroundColor: circleColor}]}>
            </View>
            <Text style={styles.type}>{type}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>
    </View>
  );
};

export default TransactionView;

const styles = StyleSheet.create({
  container: {
    height: 70,
    width: "100%",
    backgroundColor: "#0F0F0F",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    padding: 15
  },
  image: {
    width: 42,
    height: 42,
    borderRadius: 12,
    marginRight: 12,
  },
  content: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100%",
  },
  firstRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  secondRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 4
  },
  name: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  amount: {
    fontSize: 14,
    fontWeight: "500",
    color: 'white'
  },
  type: {
    color: "#AEAEAE",
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  date: {
    color: "#AEAEAE",
    fontSize: 14,
  },
  circle: {
    padding: 3,
    borderRadius: 10
  }
});
