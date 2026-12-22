import { createContext } from "react";

//drawback of context api is it re-render all components that use it 
export const TodoItemsContext = createContext({ //it provide autorecommandation for compnents
    todoItems: [],
    addItem: () => {},
    deleteItem: () => {}
})