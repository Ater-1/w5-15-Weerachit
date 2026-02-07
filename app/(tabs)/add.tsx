import { View, TextInput, Button, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useState, useEffect  } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: string,
    name: string,
    price: string
}

export default function Add() {
    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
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

    async function addBook() {
        const book = {
            id: Date.now().toString(),
            name: bookName,
            price: bookPrice
        }

        console.log(book)

        const newBook = [...allBook, book]
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setBookPrice("")
    }

    return (
        <View style={mystyle.container}>
            <Text style={{alignSelf:"flex-start",marginLeft:30,}}>ชื่อหนังสือ</Text>
            <TextInput
                value={bookName}
                onChangeText={setBookName}
                style={mystyle.input} />
            <Text style={{alignSelf:"flex-start",marginLeft:30}}>ราคาหนังสือ</Text>
            <TextInput
                value={bookPrice}
                onChangeText={setBookPrice}
                style={mystyle.input} />

                <TouchableOpacity onPress={() => addBook()}
                    style={mystyle.Button}>
                    <Text style={{color:"#ffff"}}>บันทึก</Text>
                </TouchableOpacity>
            
        </View>
    )
}

const mystyle = StyleSheet.create({
    input: {
        width: "85%",
        borderWidth: 1,
        margin:3,
        borderRadius:10,
        
    },
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#F5F5F5"
        
    },
    Button:{
      backgroundColor: "#000080",
        width: "85%",
        height: 40,
        margin: 6,
        padding: 5,
        textAlign: "center",
        alignItems: "center",
        justifyContent:"center",
        borderRadius: 10,
        marginTop:10
    }
    
})