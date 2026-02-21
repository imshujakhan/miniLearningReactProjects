import { useState } from "react";
import Dashboard from "./component/Dashboard";
import { PlayButton, Button } from "./component/Button";
function App() {
  let [count, setCount] = useState(0);

  const products = [
    { title: "Cabbage", isFruit: false, id: 1 },
    { title: "Garlic", isFruit: false, id: 2 },
    { title: "Apple", isFruit: true, id: 3 },
  ];
  const users = [
    {
      name: "Ada Lovelace",
      imageUrl: "https://i.imgur.com/1bX5QH6.jpg",
      imageSize: 90,
    },
    {
      name: "Alan Turing",
      imageUrl: "https://i.imgur.com/8RKXAIV.jpg",
      imageSize: 90,
    },
  ];
  function handleClick() {
    alert("play movies");
  }
  return (
    <>
      <Dashboard />
      <PlayButton />
      <Button label="play me" onClick={handleClick}></Button>
    </>
  );
}

export default App;
