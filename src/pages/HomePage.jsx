import Navbar from "../components/Navbar"
import Card from "../components/Card"
import { useEffect, useState } from "react"
import axios from "axios"



function HomePage(){
  const [books, setBooks] = useState([])
  const fetchbooks = async ()=>{
    const response= await axios.get("http://localhost:3000/books/")
    setBooks(response.data.datas)

  }

  useEffect(()=>{
    fetchbooks()
  }, [])

  return (
    <>
      <Navbar />
      <div className="flex flex-wrap">
        {
        books.map(function(book){
          return (
            <Card book={book} key={book.id}/>
          )
        })}
      </div>
      
    </>
  )
}

export default HomePage