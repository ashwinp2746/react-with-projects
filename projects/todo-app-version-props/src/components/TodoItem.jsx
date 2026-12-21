import { AiTwotoneDelete } from "react-icons/ai";

function TodoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <>
      <div className="col-span-4 p-4">{todoName}</div>
      <div className="col-span-2 p-4">{todoDate}</div>
      <div className="col-span-2 p-4">
        <button
          className="todo-btn px-9"
          onClick={() => onDeleteClick(todoName)}
        >
          <AiTwotoneDelete size={30}/>
        </button>
      </div>
    </>
  );
}

export default TodoItem;
