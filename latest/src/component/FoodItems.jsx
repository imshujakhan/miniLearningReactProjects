import { useState } from "react";
import Item from "./Item";
const FoodItems = ({ foodItems }) => {
  let [activeItems, setActiveItems] = useState([]);

  const onBuyButton = (item) => {
    let activeItem = [...activeItems, item];
    setActiveItems(activeItem);
    console.log(`${item} bought`);
  };

  return (
    <ul className="list-group">
      {foodItems.map((item) => (
        <Item
          key={item}
          item={item}
          bought={activeItems.includes(item)}
          handleBuyButton={() => onBuyButton(item)}
        />
      ))}
    </ul>
  );
};

export default FoodItems;
