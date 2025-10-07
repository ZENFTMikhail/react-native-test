import { Image, StyleSheet, Text, View } from "react-native";

export type PropsNotification = {
  title: string;
  balance?: string;
  cardNumber?: string;
  description?: string;
  date?: string;
  calculateValue?: string;
  type?: "Payments" | "Travel" | "Security";
  typeCard?: "Debit" | "Virtual";
  typePayment?: "Received";
  image?: string;
  isLast?: boolean;
};

const imageAvatar: { [key: string]: any } = {
  avatargirl: require("@/assets/icons/avatargirl.jpg"),
  travel: require("@/assets/icons/travel.png"),
  sent: require("@/assets/icons/Transfer.png"),
  shield: require("@/assets/icons/Shield.png"),
};

const NotificationEvent = ({
  title,
  balance,
  cardNumber,
  description,
  calculateValue,
  date,
  type,
  image,
  typePayment,
}: PropsNotification) => {
  const imageSource = imageAvatar[image ?? ""] || imageAvatar.avatargirl;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.blockImage, typePayment && styles.blockImageFull]}>
          <Image
            style={[styles.logo, typePayment && styles.logoFull]}
            resizeMode={typePayment ? "cover" : "contain"}
            source={imageSource}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.firstRow}>
            <Text style={styles.title}>{title}</Text>
            {typePayment && (
              <View
                style={{
                  backgroundColor: "#FE5900",
                  padding: 3.5,
                  borderRadius: 10,
                }}
              ></View>
            )}
          </View>

          <View style={styles.secondRow}>
            {calculateValue && (
              <Text style={styles.calculateValue}>{calculateValue}</Text>
            )}
            {cardNumber && <Text style={styles.cardNumber}>{cardNumber}</Text>}
            {balance && <Text style={styles.balance}>{balance}</Text>}
          </View>

          {description && <Text style={styles.description}>{description}</Text>}

          <View style={styles.footer}>
            {date && <Text style={styles.date}>{date}</Text>}
            {type && <Text style={styles.type}>{type}</Text>}
          </View>
        </View>
      </View>
    </View>
  );
};

export default NotificationEvent;

const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: "row",
    marginTop: 10,
  },
  blockImage: {
    backgroundColor: "#0F0F0F",
    borderRadius: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  blockImageFull: {},
  logo: {
    width: 24,
    height: 24,
    borderRadius: 8,
  },
  logoFull: {
    width: "100%",
    height: "100%",
    borderRadius: 14,
  },
  content: {
    flex: 1,
    flexDirection: "column",
  },
  firstRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 12,
  },
  balance: {
    fontSize: 16,
    fontWeight: "400",
    color: "gray",
  },
  secondRow: {
    flexDirection: "column",
    marginBottom: 8,
  },
  calculateValue: {
    color: "#FE5900",
    fontSize: 21,
    fontWeight: "600",
    marginBottom: 5,
  },
  cardNumber: {
    color: "#AEAEAE",
    fontSize: 14,
  },
  description: {
    color: "#AEAEAE",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  date: {
    color: "#666",
    fontSize: 14,
  },
  type: {
    color: "#666",
    fontSize: 14,
  },
});
