import React, { useState } from "react";
import "./TodoForm.css";

export default function TodoForm({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(value);
    setValue("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Enter a task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="add-btn" disabled={!value.trim()}>Add</button>
    </form>
  );
}
