import { StyleSheet, View } from "react-native";

const StatusExpensesBar = () => {
  return (
    <View style={styles.container}>
      <View style={styles.firstBlock}></View>
      <View style={styles.secondBlock}></View>
      <View style={styles.threeBlock}></View>
      <View style={styles.thourBlock}></View>
    </View>
  );
};

export default StatusExpensesBar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    height: 10,
    alignItems: "center",
    gap: 2,
    marginTop: 20,

  },
  firstBlock: {
    height: 8,
    width: "35%",
    backgroundColor: "#CC3F02",
    borderRadius: 10,
  },
  secondBlock: {
    width: "25%",
    height: 8,
    backgroundColor: "#FE5900",
    borderRadius: 10,
  },
  threeBlock: {
    width: "23%",
    height: 8,
    backgroundColor: "#FF9332",
    borderRadius: 10,
  },
  thourBlock: {
    width: "15.5%",
    height: 8,
    backgroundColor: "#FFD8A5",
    borderRadius: 10,
  },
});
