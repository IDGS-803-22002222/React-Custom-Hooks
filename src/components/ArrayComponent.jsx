import React, { useState } from "react";
import useArray from "../hooks/useArray";

const ArrayComponent = () => {
  const [todos, todoActions] = useArray([]);
  const [inputValue, setInputValue] = useState("");
  const [sigId, setSigId] = useState(1); // Contador para IDs incrementales

  const handleAddTodo = () => {
    if (inputValue.trim() !== "") {
      const newTodo = {
        id: sigId, // Usamos el ID incremental
        title: inputValue,
      };
      todoActions.add(newTodo);
      setSigId(sigId + 1); // Incrementamos el ID para la próxima tarea
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>tareas</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ingresa una tarea..."
          style={{
            padding: "10px",
            marginRight: "10px",
            width: "300px",
            borderRadius: "4px",
            border: "1px solid #646cff",
          }}
        />
        <button onClick={handleAddTodo}>agregar</button>
        <button
          onClick={todoActions.clear}
          style={{ marginLeft: "10px", backgroundColor: "#ff4444" }}
        >
          limpiar todo
        </button>
      </div>

      <p style={{ color: "#888" }}>tareas: {todos.length}</p>

      <div>
        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "15px",
              marginBottom: "10px",
              backgroundColor: "#1a1a1a",
              borderRadius: "8px",
              border: "1px solid #333",
            }}
          >
            <span>{todo.title}</span>
            <button
              onClick={() => todoActions.removeById(todo.id)}
              style={{
                backgroundColor: "#ff6b6b",
                padding: "5px 15px",
              }}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div>
        <details>
          <summary style={{ cursor: "pointer" }}> datos</summary>
          <pre style={{ textAlign: "left", marginTop: "10px" }}>
            {JSON.stringify(todos, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
};

export default ArrayComponent;
