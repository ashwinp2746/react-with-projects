import { useState , useRef} from "react";
import style from "./AddTodo.module.css";
import { MdAddBox } from "react-icons/md";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";

function AddTodo() {
  const {addItem} = useContext(TodoItemsContext)
  let todoNameRef = useRef();
  let todoDateRef = useRef();

  // let [todoName, setTodoName] = useState("");
  // let [todoDate, setTodoDate] = useState("");

  // const handleNameChange = (event) => {
  //   setTodoName(event.target.value);
  // };

  // const handlDateChange = (event) => {
  //   setTodoDate(event.target.value);
  // };

  const handleButton = (event) => {
    console.log(event)
    //it prevent the default behaviour of form and the data stay as it is in the form so we can handle the data on our own
    event.preventDefault();
    let todoName = todoNameRef.current.value;
    let todoDate = todoDateRef.current.value;
    todoNameRef.current.value = "";
    todoDateRef.current.value = "";
    addItem(todoName,todoDate)
    // onButtonClick(todoName, todoDate);
    // setTodoName("");
    // setTodoDate("");
  };

  return (
    <>
      {/**when form submit then it send the data to server by default and reload the page */}
      <form
        className="flex flex-row grid grid-cols-8 gap-4"
        onSubmit={handleButton}
      >
        <div className="col-span-4 p-4">
          <input
            className={`${style["inpt"]} border-2 rounded`}
            type="text"
            placeholder="Enter Todo Here"
            ref={todoNameRef}
            // value={todoName}
            // onChange={handleNameChange}
          />
        </div>
        <div className="col-span-2 p-4">
          <input
            type="date"
            className={`${style["inpt"]} border-2 rounded`}
            ref={todoDateRef}
            // onChange={handlDateChange}
            // value={todoDate}
          />
        </div>
        <div className="col-span-2 p-4">
          {/**button by default type is submit */}
          <button>
            <MdAddBox size={30} />
          </button>
        </div>
      </form>
    </>
  );
}

export default AddTodo;
