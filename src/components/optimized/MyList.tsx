import { FlatList, View } from "react-native"
import MyListItem from "./MyListItem"
import { memo } from "react"

type MyListItemType = {
    id: string,
    description: string
}

const ITEM_HEIGHT = 20;
const SEPARATOR_HEIGHT = 1;

const MyList = ({
    items
}: {
    items: MyListItemType[]
}) => {
    console.log('---items', items)
    const getItemLayout = (
        data,
        index,
    ) => ({
        length: ITEM_HEIGHT,
        offset: (ITEM_HEIGHT + SEPARATOR_HEIGHT) * index,
        index,
    });
    
    return (
        <View>
            <FlatList
                data={items}
                renderItem={({item}) => <MyListItem content={item.description} />}
                keyExtractor={item => item.id}
                getItemLayout={getItemLayout}
            />
        </View>
    )
}

export default memo(MyList)
