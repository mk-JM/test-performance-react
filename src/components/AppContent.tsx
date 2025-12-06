import { StyleSheet, View } from 'react-native';
import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import MyShoppingList from './MyShoppingList';
// import MyShoppingList from '../components/optimized/MyShoppingList';


export default function AppContent() {
  const { top, bottom, left, right } = useSafeAreaInsets();
  return (
    <View style={{
      ...styles.container,
      paddingTop: top,
      paddingBottom: bottom,
      paddingLeft: left,
      paddingRight: right,
    }}>
      <MyShoppingList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});