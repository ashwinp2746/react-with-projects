function TodoItem({todoName , todoDate}){

    return (
      <>
        <div className="col-span-4 p-4">{todoName}</div>
        <div className="col-span-2 p-4">{todoDate}</div>
        <div className="col-span-2 p-4">
          <button className="todo-btn border-2 rounded bg-red-600 text-white px-5">
            Delete
          </button>
        </div>
      </>
    );
}

export default TodoItem;