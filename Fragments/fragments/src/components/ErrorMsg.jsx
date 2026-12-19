export const ErrorMsg = () => {
  let foodItems = ["Dal", "egg", "roti"];
  return <>{foodItems.length === 0 && <h3>No food</h3>}</>;
};
