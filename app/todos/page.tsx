"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Page with Components (Route: /todos)
//
// This page composes multiple components together.
// It doesn't manage any state itself — it just renders the right components
// and lets each component handle its own responsibility.
// ─────────────────────────────────────────────────────────────────────────────

import AddTodoForm from "@/components/AddTodoForm";
import TodoList from "@/components/TodoList";

export default function TodosPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Todos</h1>
        <p className="text-sm text-gray-500 mt-1">
          Create, edit, complete, and delete your todos below.
        </p>
      </div>

      {/* AddTodoForm component — handles its own form state internally */}
      <AddTodoForm />

      {/* TodoList component — reads from Context and renders TodoItems */}
      <TodoList />
    </div>
  );
}
