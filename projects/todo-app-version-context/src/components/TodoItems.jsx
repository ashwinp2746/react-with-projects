import { useContext } from "react";
import TodoItem from "./TodoItem";
import { TodoItemsContext } from "../store/todo-items-store";

function TodoItems() {
  const {todoItems} = useContext(TodoItemsContext)
  return (
    <>
      <div className="flex flex-row grid grid-cols-8 gap-4">
        {todoItems.map((item) => (
          <TodoItem
            key={item.name}
            todoDate={item.dueDate}
            todoName={item.name}
          ></TodoItem>
        ))}
      </div>
    </>
  );
}

export default TodoItems;
