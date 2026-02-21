import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import FoodItems from "./component/FoodItems";
import ErrorMessage from "./component/ErrorMessage";
import Container from "./component/Container";
import FoodInput from "./component/FoodInput";
import { useState } from "react";

//const foodItems = [];
function App() {
  let [foodItems, setFoodItems] = useState([]);

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      let newFoodItem = e.target.value;
      e.target.value = "";
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
      console.log(`food item value is ${newFoodItem}`);
      newFoodItem = "";
      console.log(newFoodItem);
    }
  };
  return (
    <Container>
      <h1 className="foot-heading">Healthy Food</h1>
      <ErrorMessage foodItems={foodItems}></ErrorMessage>
      <FoodInput handleKeyDown={onKeyDown}></FoodInput>
      <FoodItems foodItems={foodItems}></FoodItems>
    </Container>
  );
}

export default App;
