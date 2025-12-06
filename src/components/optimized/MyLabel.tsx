import { memo } from "react";
import { View, Text, StyleSheet } from "react-native"

const MyLabel = ({ label } : {label: string}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{`${label}:`}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#cecece',
    marginBottom: 10
  },
  text: {
    color: '#000'
  }
});

export default memo(MyLabel)