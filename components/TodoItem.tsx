"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Component Props + Local UI State + Conditional Rendering
//
// TodoItem receives a `todo` as a prop (data flows DOWN from parent).
// It has its own local state for the inline edit mode (isEditing).
// It calls context functions (toggleTodo, deleteTodo, updateTodo) to
// update the global state when user interacts.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import Link from "next/link";
import { Todo } from "@/types/todo";
import { useTodos } from "@/context/TodoContext";

interface TodoItemProps {
  todo: Todo; // Props are the "inputs" to a component
}

// Helper: format ISO date string to readable form
function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo, updateTodo } = useTodos();

  // Local state — only this TodoItem needs to know if IT is being edited
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    updateTodo(todo.id, editTitle.trim(), editDescription.trim());
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    // Reset edit fields back to original values
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  // ── EDIT MODE ───────────────────────────────────────────────────────────
  if (isEditing) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-sm">
        <div className="flex flex-col gap-2">
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            autoFocus
            placeholder="Todo title"
          />
          <input
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Description (optional)"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={!editTitle.trim()}
              className="bg-green-600 text-white rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-green-700 transition-colors disabled:opacity-40"
            >
              Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="bg-white border border-gray-200 text-gray-600 rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── NORMAL MODE ─────────────────────────────────────────────────────────
  return (
    <div
      className={`border rounded-xl p-4 shadow-sm transition-all ${
        todo.completed
          ? "bg-green-50 border-green-200"
          : "bg-white border-gray-200 hover:border-indigo-200"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Complete toggle button */}
        <button
          onClick={() => toggleTodo(todo.id)}
          title={todo.completed ? "Mark incomplete" : "Mark complete"}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
            todo.completed
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-indigo-500"
          }`}
        >
          {todo.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Todo content */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm font-medium leading-snug ${
              todo.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {todo.title}
          </p>

          {todo.description && (
            <p className={`text-xs mt-0.5 leading-relaxed ${todo.completed ? "text-gray-400" : "text-gray-500"}`}>
              {todo.description}
            </p>
          )}

          {/* Dates */}
          <div className="flex flex-wrap gap-x-3 mt-1.5">
            <span className="text-xs text-gray-400">
              Created: {formatDate(todo.createdAt)}
            </span>
            {todo.updatedAt !== todo.createdAt && (
              <span className="text-xs text-gray-400">
                Updated: {formatDate(todo.updatedAt)}
              </span>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-1 flex-shrink-0">
          <Link
            href={`/todos/${todo.id}`}
            className="px-2 py-1 text-xs rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors font-medium"
          >
            View
          </Link>
          <button
            onClick={() => setIsEditing(true)}
            className="px-2 py-1 text-xs rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
