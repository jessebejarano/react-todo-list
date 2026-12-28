import { useState } from "react"


export default function App() {
    const [newItem, setNewItem] = useState("")
    return (
        <>
            <form>
                <div>
                    <label htmlFor="newItem">New Item</label>
                    <input type="text" id="newItem" />
                </div>
                <button>Add</button>
            </form>
            <h1> To do List</h1>
            <ul>
                <li>
                    <label>
                        <input type="checkbox" />
                        Item 1
                    </label>
                    <button> Delete</button>
                </li>
                <li>
                    <label>
                        <input type="checkbox" />
                        Item 2
                    </label>
                    <button> Delete</button>
                </li>
            </ul>

        </>
    )
}