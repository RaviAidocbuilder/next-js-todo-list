// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Page Component (Route: /)
//
// In Next.js App Router, every `page.tsx` file becomes a URL route.
// This file → app/page.tsx → maps to the URL "/"
//
// This is a Server Component by default (no "use client" needed).
// Server Components can't use hooks or event handlers.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";

const concepts = [
  {
    icon: "🗺️",
    title: "Routing",
    description:
      'File-based routing: each page.tsx file = a URL. /todos → app/todos/page.tsx. Dynamic routes like /todos/[id] → app/todos/[id]/page.tsx.',
    color: "bg-indigo-50 border-indigo-100",
    titleColor: "text-indigo-700",
  },
  {
    icon: "🧩",
    title: "Componentization",
    description:
      "Split UI into small, reusable components: Navbar, TodoItem, AddTodoForm, TodoList. Each component has ONE job and can be reused anywhere.",
    color: "bg-violet-50 border-violet-100",
    titleColor: "text-violet-700",
  },
  {
    icon: "🔄",
    title: "State Management",
    description:
      "Context API + useReducer: store todos globally so any component can read/update them without prop drilling.",
    color: "bg-sky-50 border-sky-100",
    titleColor: "text-sky-700",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      {/* Hero */}
      <section className="text-center py-10">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Learn Next.js by Building
        </h1>
        <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed mb-6">
          This todo app is designed to teach you the three most important Next.js
          concepts through real, working code.
        </p>
        <Link
          href="/todos"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Open Todo List →
        </Link>
      </section>

      {/* Concept cards */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 text-center">
          What you&apos;ll learn
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {concepts.map((c) => (
            <div key={c.title} className={`border rounded-xl p-5 ${c.color}`}>
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className={`font-semibold text-sm mb-1.5 ${c.titleColor}`}>
                {c.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* File structure */}
      <section className="bg-white border border-gray-200 rounded-xl p-5">
        <h2 className="font-semibold text-gray-800 mb-3 text-sm">Project Structure</h2>
        <pre className="text-xs text-gray-600 leading-relaxed font-mono bg-gray-50 rounded-lg p-4 overflow-x-auto">
{`app/
├── layout.tsx          ← Wraps ALL pages (Navbar lives here)
├── page.tsx            ← Route: /  (this page)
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
└── TodoContext.tsx     ← Global state: useReducer + Context`}
        </pre>
      </section>
    </div>
  );
}
