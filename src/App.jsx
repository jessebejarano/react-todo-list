import {useState} from "react"

export default function App() {

    const[newItem, setNewItem] = useState("")
    const[todos, setTodos] = useState([])

    function deleteTodo(id){
        setTodos(todos.filter(todo => todo.id!== id))
    }

    function handleSubmit(e) {
        e.preventDefault()
        const newTodo = {id: crypto.randomUUID(), title: newItem, completed: false}
        setTodos([... todos, newTodo])
        setNewItem("")
    }

function toggleDone(id) {
    setTodos(todos.map(todo => {
        if(todo.id === id) {
            return {...todo, completed: !todo.completed}
        }
        return todo
    }))
}

    return(
        <>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="newItem">Enter</label>
                <input type="text" id="newItem" value = {newItem} onChange={e => setNewItem(e.target.value)} />
            </div>
            <button>Add</button>
        </form>

            <h1>To do List</h1>
            
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>
                    <input type="checkbox" id={todo.id} checked ={todo.completed} onChange={() => toggleDone(todo.id)}/>
                    <label htmlFor={todo.id}>{todo.title}</label>
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
        </>
    )

}