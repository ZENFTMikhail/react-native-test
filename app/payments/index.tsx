import { StyleSheet, Text, View } from "react-native";

const Payments = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                Payments
            </Text>
        </View>
    )
}

export default Payments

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