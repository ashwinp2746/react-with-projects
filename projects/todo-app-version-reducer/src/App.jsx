import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName.jsx";
import TodoItems from "./components/TodoItems.jsx";
import EmptyMessage from "./components/EmptyMessage.jsx";
import { TodoItemsContext } from "./store/todo-items-store.jsx";

function App() {
  let [todoItems, setTodoItems] = useState([]);

  const addItem = (todoName, todoDate) => {
    setTodoItems((currValue) => [
      ...currValue,
      { name: todoName, dueDate: todoDate },
    ]);
  };

  const deleteItem = (todoName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoName);
    setTodoItems(newTodoItems);
  };

  return (
    //with the use of .Provider it prove the values to each companents that want to access the value 
    <TodoItemsContext.Provider value={{ todoItems, addItem, deleteItem }}>
      <div className="h-screen w-full">
        <div className="todo-container flex flex-col items-center justify-center">
          <AppName />
          <AddTodo />
          <EmptyMessage />
          <TodoItems />
        </div>
      </div>
    </TodoItemsContext.Provider>
  );
}

export default App;
