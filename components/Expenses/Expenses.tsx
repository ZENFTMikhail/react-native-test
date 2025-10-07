import { StyleSheet, Text, View } from "react-native";
import StatusExpensesBar from "../ui/statbar";
import TransactionsDate from "./TransactionsDate";

const Expenses = () => {
  return (
    <View style={styles.container}>
    <View style={{flexDirection: 'column'}}>
     <View style={styles.header}>
        <Text style={styles.text}>
          Expenses in <Text style={{ color: "#FE5900" }}>June</Text>
        </Text>
        <Text style={styles.balance}>$ 5,091</Text>
      </View>
      <StatusExpensesBar />
      <TransactionsDate />
    </View>
    </View>
  );
};

export default Expenses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,

  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center'
  },
  text: {
    color: "white",
    fontSize: 22,
    fontWeight: "500",
  },
  balance: {
    color: "#AEAEAE",
    fontSize: 19,
  },
});
