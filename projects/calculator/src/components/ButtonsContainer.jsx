import styles from "./ButtonsContainer.module.css"

function ButtonsContainer(){

    const buttonNames = [
      "C",
      "1",
      "2",
      "+",
      "3",
      "4",
      "-",
      "5",
      "6",
      "*",
      "7",
      "8",
      "/",
      "=",
      "9",
      "0",
      ".",
    ];

    return (
      <>
        <div className={styles.buttonsContainer}>
          {buttonNames.map((item,index) => (
            <button key={index}>{item}</button>
          ))}
        </div>
      </>
    );
}

export default ButtonsContainer;