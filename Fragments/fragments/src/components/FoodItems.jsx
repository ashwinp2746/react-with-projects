const FoodItems = () => {
  let foodItems = ["Dal", "egg", "roti"];
//   let foodItems =[]

  return (
    <>
      <ul className="list-none border-b">
        {foodItems.map((item) => (
          <li key={item} className="border-t py-2 px-2">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export default FoodItems;
