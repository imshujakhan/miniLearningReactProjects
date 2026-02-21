import { useContext, useState } from "react";
import { TodoItemsContext } from "../store/Todo-context";
import { MdOutlineAddComment } from "react-icons/md";
const TodoInput = () => {
  const { todos, setTodos } = useContext(TodoItemsContext);
  const [value, setValue] = useState("");
  const [date, setDate] = useState("");
  function add() {
    if (value && date) {
      const newTodos = [...todos, { todo: value, date: date }];
      setTodos(newTodos);
      setValue("");
      setDate("");
    }
  }

  return (
    <div className="inputField">
      <input
        placeholder="Enter Todo"
        value={value}
        type="text"
        onChange={(e) => setValue(e.target.value)}
      />
      <input
        value={date}
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={add}>
        <MdOutlineAddComment />
      </button>
    </div>
  );
};

export default TodoInput;
