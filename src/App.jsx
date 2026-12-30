import { useState } from "react"

export default function App() {

    const [newItem, setNewItem] = useState("")

    const [todos, setTodos] = useState([])


    function handleSubmit(e) {
        e.preventDefault()
        console.log(newItem)
        setNewItem("")
    }

    return(
        <>
        <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="newItem"> New Item </label>
        <input type="text" id="newItem" value={newItem} onChange={e => setNewItem(e.target.value)} />
        </div>
        <button>Add</button>
        </form>
        
        <h1>To do List</h1>
        </>
    )
}