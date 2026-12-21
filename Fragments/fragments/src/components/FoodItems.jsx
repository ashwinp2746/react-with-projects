import { useState } from "react";
import Item from "./Item";

const FoodItems = ({ items }) => {
  //   let foodItems = ["Dal", "egg", "roti"];
  //   let foodItems =[]

  let [activeItems , setActiveItems] = useState([]);

  let buttonClick = (item,event) => {
    let newItems = [...activeItems,item]
    setActiveItems(newItems)

  }

  return (
    <>
      <ul className="list-none border-b">
        {items.map((item) => (
          <Item
            key={item}
            foodItem={item}
            bought={activeItems.includes(item)}
            handleOnClick={(event) => buttonClick(item,event)}
          ></Item>
        ))}
      </ul>
    </>
  );
};

export default FoodItems;
