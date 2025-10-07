import { Image, StyleSheet, Text, View } from "react-native";
import { Card } from "../Cards/Cards";

interface ViewCardProps {
  card: Card;
}

const cardBackgrounds: { [key: string]: any } = {
  CardBack: require("@/assets/icons/CardBack.jpg"),
  CardBack2: require("@/assets/icons/CardBackInvers.jpg"),
};

const ViewCard = ({ card }: ViewCardProps) => {
  const backgroundImage = cardBackgrounds[card.background];

  return (
    <View style={styles.container}>
      <Image source={backgroundImage} style={styles.backgroundImage} />

      <View style={styles.topSection}>
        <Image
          source={require("@/assets/icons/CardElement.png")}
          style={styles.cardElement}
          resizeMode="contain"
        />
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.balanceContainer}>
          <Text style={styles.balance}>${card.balance}</Text>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.typeContainer}>
            <Text style={styles.typeText}>{card.typeCard}</Text>
          </View>
          <Text style={styles.cardNumber}>**{card.cardNumber}</Text>
        </View>
      </View>
    </View>
  );
};

export default ViewCard;

const styles = StyleSheet.create({
  container: {
    height: 98,
    borderRadius: 16,
    width: 142,
    overflow: "hidden",
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  topSection: {
    height: "30%",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  cardElement: {
    width: 30,
    height: 25,
  },
  bottomSection: {
    height: "70%",
    paddingHorizontal: 12,
    paddingBottom: 8,
    justifyContent: "space-between",
  },
  balanceContainer: {},
  balance: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    marginTop: 10,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  typeContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  typeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
  cardNumber: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
