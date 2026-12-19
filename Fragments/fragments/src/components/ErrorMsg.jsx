export default function ErrorMsg({items}){
//   let foodItems = ["Dal", "egg", "roti"];

  return (
    <>
        {items.length === 0 && <h3>No food</h3>}
    </>
  );
};
