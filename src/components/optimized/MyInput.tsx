import { memo } from "react"
import { Button, StyleSheet, TextInput, View } from "react-native"
import MyLabel from "./MyLabel"

const MyInput = ({
    label,
    placeholder,
    value,
    setMyValue,
    onPressHandler
}: {
    label: string,
    placeholder: string,
    value: string,
    setMyValue: (val: string) => void,
    onPressHandler: () => void
}) => {

    return (
        <View style={styles.container}>
            <View style={styles.subContainer}>
                <MyLabel label={label} />
                <TextInput
                    onChangeText={setMyValue}
                    value={value}
                    placeholder={placeholder}
                />
            </View>
            <Button title="Agregar" onPress={onPressHandler} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
    },
    subContainer: {
        borderWidth: 1,
        borderColor: '#000'
    }
});

export default memo(MyInput)