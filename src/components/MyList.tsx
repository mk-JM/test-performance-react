import { FlatList, View } from "react-native"
import MyListItem from "./MyListItem"

type MyListItemType = {
    id: string,
    description: string
}

const MyList = ({
    items
}: {
    items: MyListItemType[]
}) => {
    console.log('---items', items)
    return (
        <View>
            <FlatList
                data={items}
                renderItem={({item}) => <MyListItem content={item.description} />}
                keyExtractor={item => item.id}
            />
        </View>
    )
}

export default MyList
