import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";

function App() {
  let [todoItems, setTodoItems] = useState([]);

  const handleOnClick = (todoName, todoDate) => {
    //here we use previous state value as spread operator (...) todoItems and then add new item but react is async if function is depend on previous value then it dosen't need to use the todoItems
    // const newItems = [...todoItems, { name: todoName, dueDate: todoDate }];
    // setTodoItems(newItems);

    // setTodoItems((currValue) => {
    //   const newTodoItems = [...currValue , {name:todoName , dueDate:todoDate}]
    //   return newTodoItems
    // })

    //if you want to use the previous value then use Functional update it uses the updated value of todoItems called currValue 
    setTodoItems((currValue) =>
      [...currValue, { name: todoName, dueDate: todoDate }]
    );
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
