import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { View } from "react-native"
import MyInput from "./MyInput"
import MyList from "./MyList"
import { searchKeywords } from "../../utils"


const initialCart = Array(1000).fill(0).map((_, ind) => ({
    id: `item-cart-${ind}`,
    description: `Producto de ejemplo numero #${ind + 1}`,
}))

const MyShoppingList = () => {
    const [val, setVal] = useState('')
    const [list, setList] = useState(initialCart)

    const handleInputBtn = useCallback(
        () => {
            setList((prevList) => {
                return [{
                    id: `item-cart-${prevList.length}`,
                    description: val
                }, ...prevList]
            })
        },
        [val]
    )

    const hasKeywordVal = useRef(false)

    const hasKeyword = useCallback(
        () => searchKeywords(list, 'URGENTE'),
        [list]
    )

    const registerResult = useCallback(
        () => {
            console.log('--- Tiene keyword URGENTE?', hasKeywordVal.current)
        },
        []
    )

    useEffect(() => {
        if (!hasKeywordVal.current) {
            hasKeywordVal.current = hasKeyword()
        }
    }, [hasKeyword])

    useEffect(
        () => {
            // Ejecutar cada vez que se acualiza la lista
            registerResult()
        },
        [list, registerResult]
    )

    return (
        <View style={{ padding: 20 }}>
            <MyInput
                placeholder="Agregar item"
                label="Escribe lo que deseas agregar"
                value={val}
                setMyValue={setVal}
                onPressHandler={handleInputBtn}
            />
            <MyList items={list} />
        </View>
    )
}

export default memo(MyShoppingList)