import { useEffect, useState } from "react"
import { Button, View } from "react-native"
import MyInput from "./MyInput"
import MyList from "./MyList"
import { searchKeywords } from "../utils"


const initialCart = Array(1000).fill(0).map((_, ind) => ({
    id: `item-cart-${ind}`,
    description: `Producto de ejemplo numero #${ind + 1}`,
}))

const MyShoppingList = () => {
    const [list, setList] = useState(initialCart)
    const [hasKeyword, setHasKeyword] = useState(false)

    const handleInput = (val: string) => {
        setList((prevList) => {
            return [{
                id: `item-cart-${prevList.length}`,
                description: val
            }, ...prevList]
        })
    }

    const registerResult = (hasKeywordVal: boolean) => {
        console.log('--- Tiene keyword URGENTE?', hasKeywordVal)
    }

    // Cada vez que se actualiza una vista, queremos buscar ciertas palabras
    // En caso existan, lo reportaremos a un servicio
    useEffect(() => {
        if (searchKeywords(list, 'URGENTE')) {
            setHasKeyword(true)
        } else {
            setHasKeyword(false)
        }
        registerResult(hasKeyword)
    }, [list, hasKeyword])


    return (
        <View style={{ padding: 20 }}>
            <MyInput
                placeholder="Agregar item"
                label="Escribe lo que deseas agregar"
                onAddInput={handleInput} />
            <MyList items={list} />
        </View>
    )
}

export default MyShoppingList