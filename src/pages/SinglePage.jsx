import axios from "axios"
import Navbar from "../components/Navbar"
import { useEffect, useState } from "react"
import Card from "../components/Card"
import { Link, useNavigate, useParams } from "react-router-dom"
import Button from "../components/Button"
import EditPage from "./EditPage"



function SinglePage(){
    const navigate = useNavigate()
    const {id} =useParams()  //to get the parameters of <Route path="single-page/:id">
    const [book, setBook] = useState([])

    const fetchBook = async ()=>{

        const response =await axios.get("http://localhost:3000/books/" + id)
        setBook(response.data.datas)
        


    }
    useEffect(()=>{
        fetchBook()
    }, [])

    const deleteBook = async()=>{
        const response = await axios.delete("http://localhost:3000/books/"+id)
        // console.log("function trigger")
        console.log(response)
        if(response.status === 200 || response.status ===204){
            navigate("/");
            
        }else{
            alert("something went wrong");
        }
    }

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
            {/* <button onClick={deleteBook} className="bg-red-700 text-white px-4 py-1 mx-2 mt-5 cursor-pointer hover:bg-red-800">Delete</button> */}
            <Button title="Delete" sth={deleteBook}/>
            <Link to={`/edit-page/${book.id}`}><Button title="Edit" sth={EditPage}/></Link>
            
            {/* <Card book={book}/> */}
            
            

        </>
    )
}

export default SinglePage
