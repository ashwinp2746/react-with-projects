import { ErrorMsg } from "./components/ErrorMsg";
import FoodItems from "./components/FoodItems";

function App() {
  //let foodItems = ["Dal", "egg", "roti"];

  //It changes the whole ui to No food
  //IF-ELse method
  // if (foodItems.length === 0) {
  //   return <h3>No food</h3>;
  // }

  return (
    <>
      <h1 className="text-2xl font-bold">Healthy Food</h1>
      {/**Ternary Method */}
      {/* {foodItems.length === 0 ? (
        <h3>No food</h3>
      ) : (
        <ul className="list-none border-b">
          {foodItems.map((item) => (
            <li key={item} className="border-t py-2 px-2">
              {item}
            </li>
          ))}
        </ul>
      )} */}

      {/**Logical Method */}
      {/* {foodItems.length === 0 && <h3>No food</h3>} */}
      {/* <ul className="list-none border-b">
        {foodItems.map((item) => (
          <li key={item} className="border-t py-2 px-2">
            {item}
          </li>
        ))}
      </ul> */}

      <ErrorMsg/>
      <FoodItems />
    </>
  );
}

export default App;
