import React from "react";
import "./TodoItem.css";

export default function TodoItem({ todo, onRemove }) {
  return (
    <div className="todo-item">
      <span className="todo-text">{todo.text}</span>
      <button className="remove-btn" onClick={() => onRemove(todo.id)}>
        Remove
      </button>
    </div>
  );
}
