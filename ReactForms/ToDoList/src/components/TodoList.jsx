import React from "react";
import "./TodoList.css";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onRemove }) {
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onRemove={onRemove} />
      ))}
    </div>
  );
}
