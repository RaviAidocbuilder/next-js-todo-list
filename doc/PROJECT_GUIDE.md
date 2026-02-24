# TodoApp — Next.js Learning Guide

A todo app built to teach **Routing**, **Componentization**, and **State Management** in Next.js App Router.

---

## What was created

### Routes (Routing concept)

| URL | File | What it does |
|-----|------|--------------|
| `/` | `app/page.tsx` | Home page with project overview |
| `/todos` | `app/todos/page.tsx` | Main todo list page |
| `/todos/1` | `app/todos/[id]/page.tsx` | **Dynamic route** — detail for any todo |
| `/about` | `app/about/page.tsx` | Explains all concepts |

### Components (Componentization concept)

| File | Responsibility |
|------|----------------|
| `components/Navbar.tsx` | Lives in `layout.tsx` — appears on **every page** |
| `components/AddTodoForm.tsx` | Local `useState` for form inputs |
| `components/TodoItem.tsx` | Receives `todo` as prop, handles inline edit |
| `components/TodoList.tsx` | Reads from Context, maps todos → TodoItems |

### State (State Management concept)

| File | Role |
|------|------|
| `types/todo.ts` | TypeScript interface for a Todo |
| `context/TodoContext.tsx` | `useReducer` + Context = global state for all todos |

---

## Project Structure

```
app/
├── layout.tsx          ← Wraps ALL pages (Navbar lives here)
├── page.tsx            ← Route: /  (Home)
├── about/
│   └── page.tsx        ← Route: /about
└── todos/
    ├── page.tsx        ← Route: /todos
    └── [id]/
        └── page.tsx    ← Route: /todos/:id  (dynamic!)

components/
├── Navbar.tsx          ← Reused on every page via layout
├── AddTodoForm.tsx     ← Form with local useState
├── TodoItem.tsx        ← Single todo card with inline edit
└── TodoList.tsx        ← Reads from Context, renders TodoItems

context/
└── TodoContext.tsx     ← Global state: useReducer + Context

types/
└── todo.ts             ← TypeScript interface for Todo

doc/
└── PROJECT_GUIDE.md    ← This file
```

---

## Key Concepts Explained

### 1. Routing

Next.js uses **file-based routing** — the folder/file structure directly maps to URLs. No config needed.

- `app/page.tsx` → `/`
- `app/todos/page.tsx` → `/todos`
- `app/about/page.tsx` → `/about`
- `app/todos/[id]/page.tsx` → `/todos/1`, `/todos/42`, etc.

**`[id]`** in a folder name is a **dynamic segment**. One file handles infinite URLs. The value is available via `params`.

`app/layout.tsx` is special — it wraps **every** page. Anything placed here (like `<Navbar />`) appears on all pages automatically. The current page's content replaces `{children}`.

---

### 2. Componentization

Break the UI into small, focused, reusable pieces. Each component has **one job**.

```
Page (todos/page.tsx)
 └── AddTodoForm       ← handles form input state
 └── TodoList          ← reads todos, renders list
      └── TodoItem     ← one card per todo
```

**Props** = data flowing *down* from parent to child.
**"use client"** = required for any component that uses hooks (`useState`, `useEffect`) or event handlers (`onClick`, `onChange`). Server Components can't use them.

---

### 3. State Management

**Local state** (`useState`) — when only one component needs the data (e.g. form input value).

**Global state** (Context + `useReducer`) — when many components across the tree need the same data (e.g. the todos list).

#### How it works in this app

```
TodoProvider (in layout.tsx)
 ├── holds: todos[]
 ├── exposes: addTodo, updateTodo, deleteTodo, toggleTodo
 └── any component calls useTodos() to read or update
```

`useReducer` works like `useState` but for complex state. Instead of setting state directly, you **dispatch actions**:

```ts
dispatch({ type: "ADD_TODO",    payload: { title, description } })
dispatch({ type: "DELETE_TODO", payload: id })
dispatch({ type: "TOGGLE_TODO", payload: id })
dispatch({ type: "UPDATE_TODO", payload: { id, title, description } })
```

A **reducer function** receives the current state and action, and returns the new state. It never mutates state directly — it returns a new copy.

The **custom hook** `useTodos()` wraps `useContext(TodoContext)` so components don't need to import and call `useContext` manually — they just call `useTodos()`.

---

## Todo Features

| Feature | How it works |
|---------|-------------|
| **Create** | `AddTodoForm` calls `addTodo()` from context → `ADD_TODO` action |
| **Update** | `TodoItem` inline edit calls `updateTodo()` → `UPDATE_TODO` action |
| **Delete** | Delete button calls `deleteTodo()` → `DELETE_TODO` action |
| **Complete** | Circle button calls `toggleTodo()` → `TOGGLE_TODO` action |
| **Dates** | `createdAt` and `updatedAt` stored as ISO strings, formatted for display |
| **Detail view** | "View" button navigates to `/todos/[id]` — dynamic route |

---

## Tips for Learning

- Open browser DevTools → Network tab while navigating pages to see client-side routing in action
- Read the comments in each file — they explain the concept being demonstrated
- Try adding a new field to the `Todo` type (e.g. `priority`) and trace the change through all files
- Try creating a new page (e.g. `app/stats/page.tsx`) and see how the `/stats` route appears automatically
- Notice which files have `"use client"` at the top and think about *why* each one needs it

---

## Running the App

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) and explore all 4 pages.
