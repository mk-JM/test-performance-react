import { memo } from "react";
import { StyleSheet, Text, View } from "react-native"

const MyListItem = ({ content } : { content: string }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.item}>
                {content}
            </Text>
        </View>
    )
}

export default memo(MyListItem)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 20,
    paddingVertical: 1,
    paddingHorizontal: 2
  },
  item: {
    color: '#404040ff'
  }
});