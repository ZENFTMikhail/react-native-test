import { ScrollView, StyleSheet, Text, View } from "react-native";
import ViewCard from "../ui/card";

export type Card = {
  title: string;
  balance: string;
  typeCard: "Debit" | "Virtual" | "new";
  cardNumber: string;
  background: string;
};

const mockData: Card[] = [
  {
    title: "Debit",
    balance: "4,098.12",
    typeCard: "Debit",
    cardNumber: "4385",
    background: "CardBack",
  },
  {
    title: "Virtual",
    balance: "14.71",
    typeCard: "Virtual",
    cardNumber: "9081",
    background: "CardBack2",
  },
];

const Cards = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.cards}>
          {mockData.map((card, index) => (
            <ViewCard key={index} card={card} />
          ))}
          <View style={styles.newCard}>
            <Text style={styles.plus}>+</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Cards;

const styles = StyleSheet.create({
  container: {
    height: 107,
    backgroundColor: "transparent",
  },
  scrollContent: {
    paddingHorizontal: 8,
  },
  cards: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  newCard: {
    height: 98,
    width: 40,
    backgroundColor: "#0F0F0F",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  plus: {
    fontSize: 33,
    color: "white",
    fontWeight: "200",
  },
});
