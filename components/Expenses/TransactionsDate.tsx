import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import TransactionView from "../ui/transaction-view";

const mockDataByDate = [
  {
    date: "Today",
    transactions: [
      {
        image: "avatar",
        name: "Matthew Billson",
        amount: "$56.19",
        type: "Money Transfer",
        date: "Jun 9, 12:08",
        circleColor: "#CC3F02",
      },
    ],
  },
  {
    date: "Yesterday",
    transactions: [
      {
        image: "starbaks",
        name: "Starbucks",
        amount: "$122.47",
        type: "Food",
        date: "Jun 8, 19:21",
        circleColor: "#FE5900",
      },
      {
        image: "netflix",
        name: "Netflix",
        amount: "$13.17",
        type: "Entertainment",
        date: "Jun 8, 08:53",
        circleColor: "#FF9332",
      },
    ],
  },
  {
    date: "June 7",
    transactions: [
      {
        image: "avatar",
        name: "Amazon Purchase",
        amount: "$89.99",
        type: "Shopping",
        date: "Jun 7, 15:30",
        circleColor: "#4CAF50",
      },
      {
        image: "starbaks",
        name: "Uber Ride",
        amount: "$24.50",
        type: "Transport",
        date: "Jun 7, 09:15",
        circleColor: "#2196F3",
      },
    ],
  },
];

const TransactionsDate = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {mockDataByDate.map((dayData, index) => (
          <View key={index} style={styles.daySection}>
            <Text style={styles.textday}>{dayData.date}</Text>
            <View style={styles.transactionsList}>
              {dayData.transactions.map((transaction, transactionIndex) => (
                <TransactionView key={transactionIndex} {...transaction} />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 22,
    height: Platform.OS === "ios" ? 380 : 250,
  },
  scrollView: {

  },
  scrollContent: {
    gap: 20,
    paddingBottom: 20,
  },
  daySection: {
    gap: 10,
  },
  transactionsList: {
    gap: 8,
  },
  textday: {
    color: "white",
    fontSize: 16,
    fontFamily: "inter",
    fontWeight: "500",
  },
});

export default TransactionsDate;
