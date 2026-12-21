import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName";
import TodoItems from "./components/todoItems";

function App() {
  let [todoItems, setTodoItems] = useState([]);

  const handleOnClick = (todoName, todoDate) => {
    const newItems = [...todoItems, { name: todoName, dueDate: todoDate }];
    setTodoItems(newItems);
    // console.log(`${todoName} ${todoDate}`);
  };

  const handleDelete = (todoName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoName);
    setTodoItems(newTodoItems);
    // console.log(`${todoName}`);
  };

  return (
    <div className="h-screen w-full">
      <div className="todo-container flex flex-col items-center justify-center">
        <AppName />
        <AddTodo onButtonClick={handleOnClick} />
        <TodoItems todoItems={todoItems} onDeleteClick={handleDelete} />
      </div>
    </div>
  );
}

export default App;
