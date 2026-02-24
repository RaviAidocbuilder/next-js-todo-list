"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Controlled Form Component with Local State
//
// This component manages its OWN local state (title, description) using useState.
// Local state = only this component needs it.
// Global state (todos list) = stored in Context, updated via addTodo().
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { useTodos } from "@/context/TodoContext";

export default function AddTodoForm() {
  const { addTodo } = useTodos();

  // Local state: only this form needs to know the current input values
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title.trim(), description.trim());
    // Reset form after submitting
    setTitle("");
    setDescription("");
    setIsExpanded(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
    >
      <h2 className="font-semibold text-gray-800 mb-3">Add New Todo</h2>

      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
        />

        {/* Description field only shown when form is expanded */}
        {isExpanded && (
          <input
            type="text"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex-1 bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            + Add Todo
          </button>
          {isExpanded && (
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                setTitle("");
                setDescription("");
              }}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
