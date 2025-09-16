import {BrowserRouter, Routes, Route} from "react-router-dom"
import HomePage from "./pages/HomePage"
import SinglePage from "./pages/SinglePage"


function App(){
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomePage />}/>
            <Route path="/edit-page" element={<HomePage />}/>
            <Route path="/create-page" element={<HomePage />}/>
            <Route path="/single-page/:id" element={<SinglePage />}/>
        </Routes>
        </BrowserRouter>
    )
}

export default App