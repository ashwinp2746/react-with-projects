import { useState } from "react";
import Container from "./components/Container";
import ErrorMsg from "./components/ErrorMsg";
import FoodInput from "./components/FoodInput";
import FoodItems from "./components/FoodItems";

function App() {
  // let foodItems = []

  // let textStateArr = useState("Food Item Entered by user");
  // let textToShow = textStateArr[0];
  // let setTextState = textStateArr[1];

  //destructure
  let [textToShow, setTextState] = useState("Food Item Entered by user");
  let [foodItems, setFoodItems] = useState(["Dal", "egg", "roti", "idli"]);
  // console.log(`Current Value Of textState:${textToShow}`)

  //It changes the whole ui to No food
  //IF-ELse method
  // if (foodItems.length === 0) {
  //   return <h3>No food</h3>;
  // }

  // const handleOnChange = (event) =>{
  //   console.log(event.target.value)
  //   setTextState(event.target.value);
  // }

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = "";
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
      console.log(event);
      console.log(`Food Bought ${newFoodItem}`);
    }
  };

  return (
    <>
      {/**We can reuse the container and in the container there is children */}
      <Container>
        <h1 className="text-2xl font-bold text-center">Healthy Food</h1>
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

        <ErrorMsg items={foodItems} />
        <FoodInput handleKeyDown={onKeyDown} />
        <FoodItems items={foodItems} />
      </Container>

      {/* <Container>
        <p>Above are healthy food</p>
      </Container> */}
    </>
  );
}

export default App;
