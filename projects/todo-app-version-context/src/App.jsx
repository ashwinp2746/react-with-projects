import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName.jsx";
import TodoItems from "./components/TodoItems.jsx";
import EmptyMessage from "./components/EmptyMessage.jsx";
import TodoItemsContextProvider from "./store/todo-items-store.jsx";

function App() {
  return (
    //with the use of .Provider it prove the values to each companents that want to access the value
    <TodoItemsContextProvider>
      <div className="h-screen w-full">
        <div className="todo-container flex flex-col items-center justify-center">
          <AppName />
          <AddTodo />
          <EmptyMessage />
          <TodoItems />
        </div>
      </div>
    </TodoItemsContextProvider>
  );
}

export default App;
