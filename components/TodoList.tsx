"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Container Component — reads from Context, renders child components
//
// TodoList doesn't manage any todo data itself.
// It reads from the global Context and delegates rendering to TodoItem.
// This separation keeps each component focused on ONE job.
// ─────────────────────────────────────────────────────────────────────────────

import { useTodos } from "@/context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useTodos();

  // Split todos into two groups for cleaner display
  const pending = todos.filter((t) => !t.completed);
  const completed = todos.filter((t) => t.completed);

  if (todos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-5xl mb-3">📋</p>
        <p className="text-sm font-medium">No todos yet!</p>
        <p className="text-xs mt-1">Add one using the form above.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Stats bar */}
      <div className="flex gap-4 text-sm text-gray-500 bg-gray-50 rounded-xl px-4 py-2.5">
        <span>
          <strong className="text-gray-700">{todos.length}</strong> total
        </span>
        <span>
          <strong className="text-orange-600">{pending.length}</strong> pending
        </span>
        <span>
          <strong className="text-green-600">{completed.length}</strong>{" "}
          completed
        </span>
      </div>

      {/* Pending todos */}
      {pending.length > 0 && (
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
            Pending ({pending.length})
          </h3>
          <div className="flex flex-col gap-2">
            {/* Map over array → renders a TodoItem for each todo */}
            {pending.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </section>
      )}

      {/* Completed todos */}
      {completed.length > 0 && (
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
            Completed ({completed.length})
          </h3>
          <div className="flex flex-col gap-2">
            {completed.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
