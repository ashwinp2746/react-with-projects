import styles from "./Container.module.css"; 

function Container({children}) {
    {/**We can access container children via children props  */}
  return <div className={styles.container}>{children}</div>;
}

export default Container;
