"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: State Management with Context API + useReducer
//
// Instead of passing props through every component (prop drilling),
// we store todos in a "Context" that any component can read/update directly.
//
// useReducer is like useState but for complex state. You dispatch "actions"
// (like ADD_TODO, DELETE_TODO) and a reducer function decides how state changes.
// ─────────────────────────────────────────────────────────────────────────────

import { createContext, useContext, useReducer, ReactNode } from "react";
import { Todo } from "@/types/todo";

// ── 1. Define all the action types our reducer handles ──────────────────────
type TodoAction =
  | { type: "ADD_TODO"; payload: { title: string; description: string } }
  | { type: "UPDATE_TODO"; payload: { id: string; title: string; description: string } }
  | { type: "DELETE_TODO"; payload: string }
  | { type: "TOGGLE_TODO"; payload: string };

// ── 2. The Reducer: pure function — (currentState, action) => newState ──────
function todoReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "ADD_TODO":
      return [
        {
          id: Date.now().toString(),
          title: action.payload.title,
          description: action.payload.description,
          completed: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...todos,
      ];

    case "UPDATE_TODO":
      return todos.map((todo) =>
        todo.id === action.payload.id
          ? {
              ...todo,
              title: action.payload.title,
              description: action.payload.description,
              updatedAt: new Date().toISOString(),
            }
          : todo
      );

    case "DELETE_TODO":
      return todos.filter((todo) => todo.id !== action.payload);

    case "TOGGLE_TODO":
      return todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
          : todo
      );

    default:
      return todos;
  }
}

// ── 3. Define what the Context will expose to components ────────────────────
interface TodoContextType {
  todos: Todo[];
  addTodo: (title: string, description: string) => void;
  updateTodo: (id: string, title: string, description: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
}

// ── 4. Create the Context (starts as undefined) ─────────────────────────────
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// ── 5. Sample data so the app isn't empty on first load ─────────────────────
const initialTodos: Todo[] = [
  {
    id: "1",
    title: "Learn Next.js App Router",
    description: "Understand file-based routing, layouts, and dynamic routes like /todos/[id]",
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Understand React Components",
    description: "Break UI into small, reusable pieces like Navbar, TodoItem, AddTodoForm",
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "3",
    title: "Master State Management",
    description: "Use Context API + useReducer to share state across the whole app",
    completed: false,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

// ── 6. Provider: wraps the app and makes state available everywhere ──────────
export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);

  const addTodo = (title: string, description: string) =>
    dispatch({ type: "ADD_TODO", payload: { title, description } });

  const updateTodo = (id: string, title: string, description: string) =>
    dispatch({ type: "UPDATE_TODO", payload: { id, title, description } });

  const deleteTodo = (id: string) =>
    dispatch({ type: "DELETE_TODO", payload: id });

  const toggleTodo = (id: string) =>
    dispatch({ type: "TOGGLE_TODO", payload: id });

  return (
    <TodoContext.Provider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

// ── 7. Custom Hook: a clean way for components to use the context ────────────
// Instead of writing useContext(TodoContext) everywhere, just call useTodos()
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used inside a <TodoProvider>");
  }
  return context;
}
