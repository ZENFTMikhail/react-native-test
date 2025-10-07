import { Image, StyleSheet, Text, View } from "react-native";

const InfoBlockProfile = () => {
    return (
        <View style={styles.container}>
            <View style={styles.profile}>
                <View style={styles.logo}>
                    <Image source={require("@/assets/icons/user.png")} />
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 2}}>
                    <Text style={styles.profileName}>Charlotte </Text>
                 <Image style={{height: 12}} source={require("@/assets/icons/Vector.png")}/> 
                </View>
                 
            </View>
            <View>
                <Image style={{width: 24, height: 24}} source={require("@/assets/icons/qr.png")} />
            </View>
        </View>
    )
}

export default InfoBlockProfile;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 40, 
        paddingHorizontal: 16,
    },
    profile: {
        alignItems: "center",
        flexDirection: "row",
        gap: 12
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#171717ff",
        justifyContent: 'center',
        alignItems: 'center'
    },
    profileName: {
        color: "white",
        fontSize: 18,
        fontFamily: "inter",
        fontWeight: "500"
    }
})