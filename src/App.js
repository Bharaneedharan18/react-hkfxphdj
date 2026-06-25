import React, { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todo, setTodo] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTodo([...todo, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTodo(todo.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#ffffff",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#4c1d95" }}>TO DO List</h1>

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            width: "70%",
            padding: "10px",
            border: "2px solid #667eea",
            borderRadius: "8px",
            fontSize: "16px",
            outline: "none",
          }}
        />

        <button
          onClick={addTask}
          style={{
            marginLeft: "10px",
            padding: "10px 15px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ➕ Add
        </button>

        <h3 style={{ color: "#7c3aed" }}>
          Total Tasks: {todo.length}
        </h3>

        {todo.length === 0 ? (
          <p style={{ color: "#666" }}>No tasks available</p>
        ) : (
          todo.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "12px",
                padding: "12px",
                background: "#eef2ff",
                borderLeft: "6px solid #667eea",
                borderRadius: "8px",
              }}
            >
              <span
                style={{
                  color: "#1e3a8a",
                  fontWeight: "bold",
                }}
              >
                {index + 1}. {item}
              </span>

              <button
                onClick={() => deleteTask(index)}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "7px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                ❌ Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}