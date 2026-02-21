import { useState } from "react";
import TodoItems from "./components/TodoItems";
import { TodoItemsContext } from "./store/Todo-context";
import TodoHead from "./components/TodoHead";
import TodoInput from "./components/TodoInput";

function App() {
  let [todos, setTodos] = useState([]);

  return (
    <TodoItemsContext.Provider value={{ todos, setTodos }}>
      <div className="container">
        <TodoHead></TodoHead>
        <TodoInput></TodoInput>
        <TodoItems></TodoItems>
      </div>
    </TodoItemsContext.Provider>
  );
}
export default App;
