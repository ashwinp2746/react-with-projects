import TodoItem from "./TodoItem";

function TodoItems({todoItems}) {
  return (
    <>
      <div className="flex flex-row grid grid-cols-8 gap-4">
        {todoItems.map((items) => (
          <TodoItem
            todoDate={items.duedate}
            todoName={items.name}
          ></TodoItem>
        ))}
      </div>
    </>
  );
}

export default TodoItems;
