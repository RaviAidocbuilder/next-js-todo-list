"use client";
import { List } from "@/types/todo";
interface Props {
  todos: List[];
  title: string;
  onSelect: (todo: List) => void;
}

export default function TodoList({ todos, title, onSelect }: Props) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-sm">
      Here comes todo items
      <ul>
        {todos.map((todo, i) => (
          <li
            key={todo.id || i}
            onClick={() => onSelect(todo)}
            className={`cursor-pointer ${todo.name === title ? "text-blue-500 font-bold" : ""}`}
          >
            {todo.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
