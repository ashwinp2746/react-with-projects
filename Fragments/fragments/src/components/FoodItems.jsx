import Item from "./Item";

const FoodItems = ({items}) => {
//   let foodItems = ["Dal", "egg", "roti"];
//   let foodItems =[]

  return (
    <>
      <ul className="list-none border-b">
        {items.map((item) => (
        <Item key={item} foodItem={item}
        handleOnClick={() => console.log(`${item} bought`)}></Item>
        ))}
      </ul>
    </>
  );
};

export default FoodItems;
