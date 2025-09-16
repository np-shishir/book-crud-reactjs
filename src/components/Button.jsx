function Button({title, sth}){
    return (
        <button onClick={sth} className="bg-red-700 text-white px-4 py-1 mx-2 mt-5 cursor-pointer hover:bg-red-800">{title}</button>
    )
}

export default Button