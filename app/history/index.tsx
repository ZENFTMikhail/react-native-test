import { StyleSheet, Text, View } from "react-native";

const History = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                History
            </Text>
        </View>
    )
}

export default History

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 24,
  },
});