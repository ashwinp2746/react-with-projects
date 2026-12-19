import './App.css'
import AddTodo from './components/AddTodo';
import AppName from './components/AppName';
import TodoItem1 from './components/TodoItem1';
import TodoItem2 from './components/TodoItem2';
import "./App.css";

function App() {
  return (
    <div className="h-screen w-full">
      <div className="todo-container flex flex-col items-center justify-center">
        <AppName />
        <div className="flex flex-row grid grid-cols-8 gap-4">
          <AddTodo />
          <TodoItem1 />
          <TodoItem2 />
        </div>
      </div>
    </div>
  );
}

export default App
