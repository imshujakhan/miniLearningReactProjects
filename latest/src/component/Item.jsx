import styles from "./Item.module.css";

const Item = ({ item, handleBuyButton, bought }) => {
  return (
    <li
      className={`${styles["sk-item"]} list-group-item ${bought && "active"}`}
    >
      <span className={`${styles["sk-span"]}`}>{item}</span>
      <button
        className={`${styles.button} btn btn-info`}
        onClick={handleBuyButton}
      >
        Buy
      </button>
    </li>
  );
};
export default Item;
