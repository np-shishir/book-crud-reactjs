import axios from "axios"
import Navbar from "../components/Navbar"
import { useEffect, useState } from "react"
import Card from "../components/Card"
import { useParams } from "react-router-dom"

function SinglePage(){
    const {id} =useParams()  //to get the parameters of <Route path="single-page/:id">
    const [book, setBook] = useState([])

    const fetchBook = async ()=>{

        const response =await axios.get("http://localhost:3000/books/" + id)
        setBook(response.data.datas)
        


    }
    useEffect(()=>{
        fetchBook()
    }, [])
    return (
        <>
            <Navbar />
            <br />
            <br />
            <br />
            <br />


            <h1>{book.bookName}</h1>
            <h1>{book.bookPrice}</h1>
            <h1>{book.bookAuthor}</h1>
            <h1>{book.bookGenre}</h1>
            
            {/* <Card book={book}/> */}
            
            

        </>
    )
}

export default SinglePage
