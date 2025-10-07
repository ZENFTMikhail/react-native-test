import { ScrollView, StyleSheet, Text, View } from "react-native";
import NotificationEvent, { PropsNotification } from "../ui/notification-event";

const mockNotifications: { [key: string]: PropsNotification[] } = {
  "TODAY, 17 JUNE": [
    {
      title: "Received from Anna",
      balance: "$4,098.12",
      calculateValue: "+$110",
      cardNumber: "Debit ** 4385",
      date: "17 June 2025, 17:49 ·",
      type: "Payments",
      image: "avatargirl",
      typePayment: "Received",
    },
  ],
  "YESTERDAY, 16 JUNE": [
    {
      title: "See our limited offer!",
      balance: "",
      cardNumber: "",
      description:
        "Would you like to visit new countries? Maybe it's your time!",
      date: "16 June 2025, 23:08 ·",
      type: "Travel",
      image: "travel",
    },
    {
      title: "Sent to ** 2041",
      balance: "$3,987.5",
      calculateValue: "-$14.62",
      cardNumber: "Debit ** 4385",
      description: "",
      date: "16 June 2025, 06:18 ·",
      type: "Payments",
      image: "sent",
    },
  ],
  "24 MARCH 2025": [
    {
      title: "New login into account",
      balance: "",
      cardNumber: "",
      description:
        "Your have logged in from a new location: IOS 26.0.1 · 109.255.84.7 · Spain",
      date: "24 March 2025, 15:44 ·",
      type: "Security",
      image: "shield",
    },
  ],
};

const NotificationsAll = () => {
  const dates = Object.entries(mockNotifications);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {dates.map(([date, notifications], dateIndex) => (
          <View key={date}>
            <Text style={styles.dateHeader}>{date}</Text>
            <View style={styles.notificationsBlock}>
              {notifications.map((notification, index) => (
                <NotificationEvent
                  key={index}
                  {...notification}
                  isLast={index === notifications.length - 1}
                />
              ))}
            </View>
            {dateIndex < dates.length - 1 && (
              <View style={styles.dateDivider} />
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationsAll;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  scrollView: {
    flex: 1,
  },
  dateHeader: {
    color: "#AEAEAE",
    fontSize: 14,
    fontWeight: "600",
    marginHorizontal: 16,
    fontFamily: "inter",
  },
  notificationsBlock: {
    marginHorizontal: 12,
    borderRadius: 12,
  },
  dateDivider: {
    height: 1,
    backgroundColor: "#333",
    marginHorizontal: 16,
    marginVertical: 10,
  },
});
