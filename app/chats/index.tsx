import { StyleSheet, Text, View } from "react-native";

const Chats = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                Chats
            </Text>
        </View>
    )
}

export default Chats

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