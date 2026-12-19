import styles from "./FoodInput.module.css";

function FoodInput({handleChange}) {
    
  return (
    <input
      type="text"
      placeholder="Enter Food Item"
      className={styles.foodInput}
      onChange={handleChange}
    />
  );
}

export default FoodInput;
