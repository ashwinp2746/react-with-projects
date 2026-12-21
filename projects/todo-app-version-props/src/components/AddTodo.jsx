import { useState } from "react";
import style from "./AddTodo.module.css";
import { MdAddBox } from "react-icons/md";

function AddTodo({ onButtonClick }) {
  let [todoName, setTodoName] = useState("");
  let [todoDate, setTodoDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handlDateChange = (event) => {
    setTodoDate(event.target.value);
  };

  const handleButton = (event) => {
    console.log(event)
    //it prevent the default behaviour of form and ans data stay as it is in the form so we can handle the data on own
    event.preventDefault();
    onButtonClick(todoName, todoDate);
    setTodoName("");
    setTodoDate("");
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
            value={todoName}
            className={`${style["inpt"]} border-2 rounded`}
            type="text"
            placeholder="Enter Todo Here"
            onChange={handleNameChange}
          />
        </div>
        <div className="col-span-2 p-4">
          <input
            type="date"
            className={`${style["inpt"]} border-2 rounded`}
            onChange={handlDateChange}
            value={todoDate}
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
