import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";

function EmptyMessage(){

    const {todoItems} = useContext(TodoItemsContext)

    return todoItems.length === 0 && <h1>Empty Todo</h1>
}

export default EmptyMessage;