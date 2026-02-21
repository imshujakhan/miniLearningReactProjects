import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";
const App = () => {
  const [value, setValue] = useState("");
  let handleClick = (item) => {
    if (item === "C") {
      setValue("");
    } else if (item === "=") {
      const result = eval(value);
      setValue(result);
    } else {
      let displayValue = value + item;
      setValue(displayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <Display value={value}></Display>
      <ButtonsContainer onButtonClick={handleClick}></ButtonsContainer>
    </div>
  );
};

export default App;
