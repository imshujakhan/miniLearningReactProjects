import { FaDeleteLeft } from "react-icons/fa6";
import { TodoItemsContext } from "../store/Todo-context";
import { useContext } from "react";
function TodoItems() {
  const { todos, setTodos } = useContext(TodoItemsContext);
  function remove(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }
  return (
    <div className="todoslist">
      <table>
        {todos.map((item, index) => {
          return (
            <tr key={index}>
              <td>{item.todo}</td>
              <td>{item.date}</td>
              <td>
                <button onClick={() => remove(index)}>
                  <FaDeleteLeft />
                </button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
}

export default TodoItems;
