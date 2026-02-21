import { useContext } from "react";
import { TodoItemsContext } from "../store/Todo-context";

const TodoHead = () => {
  const { setTodos } = useContext(TodoItemsContext);
  function removeAll() {
    setTodos([]);
  }
  return (
    <div className="heading">
      <h1>Todo App</h1>
      <button onClick={removeAll}>Clear All</button>
    </div>
  );
};

export default TodoHead;
