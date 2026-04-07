import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import { db } from "../db/todosDb";
import type { Todo } from "../types/todo";

const Todos = () => {
  const todos = useLiveQuery(() => db.todos.toArray(), []);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = async () => {
    if (!inputValue) return alert("input tidak boleh kosong");
    await db.todos.add({ title: inputValue, completed: false });
    setInputValue("");
  };

  const toggleTodo = async (todo: Todo) => {
    await db.todos.update(todo.id!, { completed: !todo.completed });
  };

  const deleteTodo = async (id: number) => {
    await db.todos.delete(id);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Todos</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          placeholder="Add a new todo..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddTodo}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {todos?.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-2 p-3 bg-gray-100 rounded-md"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo)}
              className="w-4 h-4"
            />
            <span
              className={`flex-1 ${
                todo.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {todo.title}
            </span>
            <button
              onClick={() => deleteTodo(todo.id!)}
              className="px-2 py-1 text-red-500 hover:bg-red-100 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
