import style from "./Item.module.css";

function Item({foodItem,handleOnClick}){

  //if you want to firect access foodItem then you don't write foodItem in the breaket and write only btnClick in the onClick function
  // const btnClick = (event) =>{
  //   //shows synthhheticBaseEnvent
  //   console.log(event);
  //   console.log(`${foodItem} being bought`)
  // }

    //destructuring
    //let {foodItem} = props;

    return (
      <>
        {/**bacause style is object that's why it contains int {} and `${}` */}
        <li className={`${style["back-item"]} border-t py-2 px-2`}>
          <span className={`${style["item-color"]}`}>{foodItem}</span>
          <button className={`${style.button} rounded-full`}
          // onClick={() => btnClick(foodItem)}
          onClick={handleOnClick}
          >Buy</button>
        </li>
      </>
    );
}

export default Item;