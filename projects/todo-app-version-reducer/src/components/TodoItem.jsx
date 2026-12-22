import { useContext } from "react";
import { AiTwotoneDelete } from "react-icons/ai";
import { TodoItemsContext } from "../store/todo-items-store";

function TodoItem({todoName,todoDate}) {

  //destrucuting because in the provide value it store in scope{todoItems}
  const {deleteItem} = useContext(TodoItemsContext)

  return (
    <>
      <div className="col-span-4 p-4">{todoName}</div>
      <div className="col-span-2 p-4">{todoDate}</div>
      <div className="col-span-2 p-4">
        <button
          className="todo-btn px-9"
          onClick={() => deleteItem(todoName)}
        >
          <AiTwotoneDelete size={30}/>
        </button>
      </div>
    </>
  );
}

export default TodoItem;
