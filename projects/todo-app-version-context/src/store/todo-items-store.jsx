import { createContext } from "react";

//drawback of context api is it re-render all components that use it 
export const TodoItemsContext = createContext({ //it provide autorecommandation for compnents
    todoItems: [],
    addItem: () => {},
    deleteItem: () => {}
})

function todoReducer(currTodoItems, action) {
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") {
    newTodoItems = [
      ...currTodoItems,
      {
        name: action.payload.todoName,
        dueDate: action.payload.todoDate,
      },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter(
      (item) => item.name != action.payload.todoName,
    );
  }
  return newTodoItems;
}


const TodoItemsContextProvider = ({children}) => {
  // let [todoItems, setTodoItems] = useState([]);
  const [todoItems, dispatchTodoItems] = useReducer(todoReducer, []);

  const addItem = (todoName, todoDate) => {
    const newItemAction = {
      type: "NEW_ITEM",
      payload: {
        todoName,
        todoDate,
      },
    };

    dispatchTodoItems(newItemAction);
    // setTodoItems((currValue) => [
    //   ...currValue,
    //   { name: todoName, dueDate: todoDate },
    // ]);
  };

  const deleteItem = (todoName) => {
    const deleteItemAction = {
      type: "DELETE_ITEM",
      payload: {
        todoName,
      },
    };
    dispatchTodoItems(deleteItemAction);

    // const newTodoItems = todoItems.filter((item) => item.name !== todoName);
    // setTodoItems(newTodoItems);
  };

  return(
    <TodoItemsContext.Provider value={{ todoItems, addItem, deleteItem }}>
        {children}
    </TodoItemsContext.Provider>
  )                   
};

export default TodoItemsContextProvider;