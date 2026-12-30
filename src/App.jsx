import {useState} from "react"
export default function App(){

    const[newItem, setNewItem] = useState("")
    const [todos, setTodos] = useState([])

function handleSubmit(e){
    e.preventDefault()
    const newTodo = {id : crypto.randomUUID(), title: newItem, completed: false}
    setTodos([...todos, newTodo])
    setNewItem("")    
    }

function deleteTodo(id){
    setTodos(todos.filter(todo => todo.id !== id))
}

return (
<>
<form onSubmit={handleSubmit}>
<div>
<label htmlFor="newItem">Enter</label>
<input id="newItem" value={newItem} onChange={e => setNewItem(e.target.value)} />


</div>
<button>Add</button>


</form>


<h1>To do List</h1>
<ul>
    {todos.map(todo => (
        <li key={todo.id}>
        <input id={todo.id} type="checkbox" checked={todo.completed}/>
        <label htmlFor={todo.id}>{todo.title}</label>
        <button onClick = {() => deleteTodo(todo.id)}>Delete</button>
    </li>
))}
</ul>
</>

)

}