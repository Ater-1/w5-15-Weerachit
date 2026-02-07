import { View, TextInput, Button, StyleSheet, Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: string,
    name: string,
    price: string
}

export default function Home() {

    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }

    }

    async function removeBook(id: string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)
    }

    return (
        <View style={mystyle.container}>

            <FlatList
                data={allBook}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={mystyle.stylebog}>
                        
                            <Text>รหัส : {item.id}</Text>
                            <Text>เรื่อง : {item.name}</Text>
                            <Text>ราคา : {item.price}</Text>
                        


                        <TouchableOpacity onPress={() => removeBook(item.id)}
                            style={mystyle.TouchableOpacity}>
                            <Text style={{ color: "white" }}>ลบ</Text>

                        </TouchableOpacity>
                    </View>


                )}
            />

        </View>
    )
}

const mystyle = StyleSheet.create({
    TouchableOpacity: {
        backgroundColor: "red",
        width: "95%",
        height: 30,
        margin: 6,
        padding: 5,
        textAlign: "center",
        alignItems: "center",
        borderRadius: 10,
        marginTop:10
    },
    container: {
        flex: 1,
        backgroundColor: "#00FFFF",
        padding: 20,


    },
    stylebog: {
        borderRadius: 15,
        backgroundColor: "#E0FFFF",
        width: "95%",
        margin: 10,
        padding: 10
    }
})