import Display from "./components/Display";
import styles from "./App.module.css"
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";

function App(){

const [number , setNumber] = useState("");         

const handleOnClick = (buttonText) => {
  if(buttonText === 'C'){
    setNumber("")
  } else if (buttonText === '='){
    const result = eval(number)
    setNumber(result)
  } else{
    const newValue = number + buttonText;
    setNumber(newValue);
  }
}

return (
  <>
    <div className={styles.calculator}>
      <Display displayValue={number}/>
      <ButtonsContainer handleOnClick={handleOnClick}/>
    </div>
  </>
);
}

export default App;