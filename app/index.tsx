import Cards from '@/components/Cards/Cards';
import Expenses from '@/components/Expenses/Expenses';
import InfoBlockProfile from '@/components/InfoBlock/InfoBlockProfile';
import TopBarMenu from '@/components/TopBar/TopBarMenu';
import { StyleSheet, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <InfoBlockProfile />
        <TopBarMenu />
        <Cards />
        <Expenses />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  content: {
    flex: 1,
    flexDirection: "column",
    gap: 24,
    paddingTop: 70
  },
});