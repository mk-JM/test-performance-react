export const searchKeywords = (list: {
    id: string,
    description: string
}[], keyword: string) => {
    const mergeAllContent = list.reduce((prev, curr) => {
        return `${prev} ${curr.description}`
    }, '')
    return mergeAllContent.includes(keyword)
}