import styles from "./Display.module.css";

const Display = ({ value }) => {
  return (
    <div>
      <input type="text" className={styles.display} value={value} readOnly />
    </div>
  );
};

export default Display;
