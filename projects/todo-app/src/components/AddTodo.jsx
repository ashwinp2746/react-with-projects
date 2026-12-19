function AddTodo() {
  return (
    <>
      <div className="col-span-4 p-4">
        <input
          type="text"
          placeholder="Enter Todo Here"
          className="border-2 rounded"
        />
      </div>
      <div className="col-span-2 p-4">
        <input type="date" className="border-2 rounded" />
      </div>
      <div className="col-span-2 p-4">
        <button className="todo-btn border-2 rounded bg-green-600 text-white px-5">
          Add
        </button>
      </div>
    </>
  );
}

export default AddTodo;
