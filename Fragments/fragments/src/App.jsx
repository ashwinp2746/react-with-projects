import Container from "./components/Container";
import ErrorMsg from "./components/ErrorMsg";
import FoodInput from "./components/FoodInput";
import FoodItems from "./components/FoodItems";

function App() {
  // let foodItems = []
  let foodItems = ["Dal", "egg", "roti", "idli"];

  //It changes the whole ui to No food
  //IF-ELse method
  // if (foodItems.length === 0) {
  //   return <h3>No food</h3>;
  // }

  const handleOnClick = (event) =>{
    console.log(event.target.value)
  }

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
        <FoodInput handleChange={handleOnClick}/>
        <FoodItems items={foodItems} />
      </Container>

      {/* <Container>
        <p>Above are healthy food</p>
      </Container> */}
    </>
  );
}

export default App;
