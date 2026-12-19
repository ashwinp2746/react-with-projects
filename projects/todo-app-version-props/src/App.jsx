import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName";
import TodoItems from "./components/todoItems";

function App() {
  const todoItems = [
    {
      name: "run",
      dueDate: 10 / 12 / 2026,
    },
    {
      name: "exercise",
      dueDate: 10 / 12 / 2026,
    },
  ];

  return (
    <div className="h-screen w-full">
      <div className="todo-container flex flex-col items-center justify-center">
        <AppName />
        <div className="flex flex-row grid grid-cols-8 gap-4">
          <AddTodo />
        </div>
        <TodoItems todoItems={todoItems} />
      </div>
    </div>
  );
}

export default App;
