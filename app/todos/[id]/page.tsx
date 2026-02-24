"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Dynamic Route (Route: /todos/[id])
//
// The [id] in the folder name is a dynamic segment.
// /todos/1  → id = "1"
// /todos/42 → id = "42"
//
// In Next.js 15+, `params` is a Promise, so we use React's `use()` to read it.
// This page reads the id, finds the matching todo, and shows its full details.
// ─────────────────────────────────────────────────────────────────────────────

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTodos } from "@/context/TodoContext";

function formatDateTime(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TodoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Unwrap the params Promise using React's use() hook
  const { id } = use(params);
  const { todos, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const router = useRouter();

  // Find the specific todo by id from global context
  const todo = todos.find((t) => t.id === id);

  // Local state for inline editing on this detail page
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo?.title ?? "");
  const [editDescription, setEditDescription] = useState(todo?.description ?? "");

  // If no todo found with this id, show a 404-like message
  if (!todo) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Todo not found</h1>
        <p className="text-gray-500 text-sm mb-6">
          The todo with ID &quot;{id}&quot; doesn&apos;t exist.
        </p>
        <Link
          href="/todos"
          className="text-sm text-indigo-600 hover:underline font-medium"
        >
          ← Back to all todos
        </Link>
      </div>
    );
  }

  const handleSave = () => {
    if (!editTitle.trim()) return;
    updateTodo(todo.id, editTitle.trim(), editDescription.trim());
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
    router.push("/todos"); // Navigate back after deleting
  };

  return (
    <div className="max-w-2xl">
      {/* Breadcrumb navigation */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/todos" className="hover:text-indigo-600 transition-colors">
          Todos
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">
          {todo.title}
        </span>
      </nav>

      {/* Todo detail card */}
      <div className={`border rounded-2xl p-6 shadow-sm ${todo.completed ? "bg-green-50 border-green-200" : "bg-white border-gray-200"}`}>

        {/* Status badge */}
        <div className="flex items-center justify-between mb-5">
          <span
            className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              todo.completed
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {todo.completed ? "✓ Completed" : "● Pending"}
          </span>
          <span className="text-xs text-gray-400 font-mono">ID: {todo.id}</span>
        </div>

        {/* Content — switches between view and edit mode */}
        {isEditing ? (
          <div className="flex flex-col gap-3 mb-5">
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 font-medium"
              autoFocus
              placeholder="Title"
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              placeholder="Description (optional)"
              rows={3}
            />
          </div>
        ) : (
          <div className="mb-5">
            <h1
              className={`text-xl font-bold mb-2 ${
                todo.completed ? "line-through text-gray-400" : "text-gray-900"
              }`}
            >
              {todo.title}
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">
              {todo.description || (
                <span className="italic text-gray-400">No description.</span>
              )}
            </p>
          </div>
        )}

        {/* Dates section */}
        <div className="bg-gray-50 rounded-xl p-3 mb-5 flex flex-col gap-1.5 border border-gray-100">
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <span className="font-medium w-16 flex-shrink-0">Created</span>
            <span>{formatDateTime(todo.createdAt)}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <span className="font-medium w-16 flex-shrink-0">Updated</span>
            <span>{formatDateTime(todo.updatedAt)}</span>
          </div>
        </div>

        {/* Action buttons */}
        {isEditing ? (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={!editTitle.trim()}
              className="bg-green-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-40"
            >
              Save Changes
            </button>
            <button
              onClick={() => {
                setEditTitle(todo.title);
                setEditDescription(todo.description);
                setIsEditing(false);
              }}
              className="border border-gray-200 text-gray-600 rounded-lg px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                todo.completed
                  ? "bg-orange-50 text-orange-600 hover:bg-orange-100 border border-orange-200"
                  : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
              }`}
            >
              {todo.completed ? "Mark as Pending" : "Mark as Complete"}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-500 hover:bg-red-100 border border-red-200 transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Back link */}
      <Link
        href="/todos"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition-colors mt-5"
      >
        ← Back to all todos
      </Link>
    </div>
  );
}
