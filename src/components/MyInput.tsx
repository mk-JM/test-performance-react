import { useState } from "react"
import { Button, StyleSheet, TextInput, View } from "react-native"
import MyLabel from "./MyLabel"

const MyInput = ({ label, placeholder, defaultValue, onAddInput }: { label: string, placeholder: string, defaultValue?: string, onAddInput?: (val: string) => void }) => {
    const [myValue, setMyValue] = useState(defaultValue ?? '')

    const handleAddItem = () => {
        if (onAddInput) {
            onAddInput(myValue)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.subContainer}>
                <MyLabel label={label} />
                <TextInput
                    onChangeText={setMyValue}
                    value={myValue}
                    placeholder={placeholder}
                />
            </View>
            <Button title="Agregar" onPress={handleAddItem} />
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

export default MyInput