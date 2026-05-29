import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const inputRef = useRef(null);

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }

    inputRef.current.focus();
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (todo.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: todo,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTodo("");

    inputRef.current.focus();
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteTodo = (id) => {
    const confirmDelete = window.confirm(
      "Delete this todo?"
    );

    if (!confirmDelete) return;

    setTodos(
      todos.filter((item) => item.id !== id)
    );
  };

  const editTodo = (id) => {
    const newText = prompt("Edit Todo");

    if (!newText || newText.trim() === "")
      return;

    setTodos(
      todos.map((item) =>
        item.id === id
          ? { ...item, text: newText }
          : item
      )
    );
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === "active")
      return !item.completed;

    if (filter === "completed")
      return item.completed;

    return true;
  });

  return (
    <div className="container">
      <h1>Todo Application</h1>

      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter a task..."
          value={todo}
          onChange={(e) =>
            setTodo(e.target.value)
          }
        />

        <button
          className="add-btn"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      <div className="badge">
        Total Tasks : {todos.length}
      </div>

      <div className="filter-buttons">
        <button
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          onClick={() =>
            setFilter("completed")
          }
        >
          Completed
        </button>
      </div>

      {filteredTodos.length === 0 ? (
        <p className="empty">
          No tasks available.
        </p>
      ) : (
        <ul>
          {filteredTodos.map((item) => (
            <li key={item.id}>
              <span
                className={
                  item.completed
                    ? "completed"
                    : ""
                }
              >
                {item.text}
              </span>

              <div className="actions">
                <button
                  className="done-btn"
                  onClick={() =>
                    toggleTodo(item.id)
                  }
                >
                  {item.completed
                    ? "Undo"
                    : "Done"}
                </button>

                <button
                  className="edit-btn"
                  onClick={() =>
                    editTodo(item.id)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTodo(item.id)
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;