// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Another Route (Route: /about)
//
// Creating this file automatically creates the /about route.
// No configuration needed — that's the power of file-based routing!
// This is a Server Component (no "use client") since it has no interactivity.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";

const topics = [
  {
    title: "1. File-based Routing",
    icon: "🗺️",
    points: [
      'app/page.tsx → "/" (Home)',
      'app/todos/page.tsx → "/todos"',
      'app/about/page.tsx → "/about" (this page)',
      'app/todos/[id]/page.tsx → "/todos/1", "/todos/2", etc.',
      "app/layout.tsx wraps ALL pages with shared UI",
    ],
  },
  {
    title: "2. Components",
    icon: "🧩",
    points: [
      "Navbar — rendered once in layout, appears everywhere",
      "AddTodoForm — local state (useState) for form inputs",
      "TodoItem — receives todo as props, handles inline edit",
      "TodoList — reads from Context, maps todos → TodoItems",
      '"use client" needed for hooks and event handlers',
    ],
  },
  {
    title: "3. State Management",
    icon: "🔄",
    points: [
      "TodoContext.tsx holds all todos globally",
      "useReducer handles actions: ADD, UPDATE, DELETE, TOGGLE",
      "TodoProvider wraps the app in layout.tsx",
      "useTodos() hook — any component reads/updates todos",
      "No prop drilling needed — components access state directly",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">About this App</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          This todo app is a learning project. Each feature demonstrates a key
          Next.js concept. Read the code comments — they explain the &quot;why&quot;,
          not just the &quot;what&quot;.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {topics.map((topic) => (
          <div key={topic.title} className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span>{topic.icon}</span>
              {topic.title}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {topic.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-indigo-400 mt-0.5 flex-shrink-0">▸</span>
                  <code className="font-mono text-xs leading-relaxed bg-gray-50 px-1.5 py-0.5 rounded">
                    {point}
                  </code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
        <h2 className="font-semibold text-indigo-800 mb-2 text-sm">💡 Tips for Learning</h2>
        <ul className="flex flex-col gap-1.5 text-sm text-indigo-700">
          <li>→ Open browser DevTools and watch the Network tab while navigating pages</li>
          <li>→ Read the comments in each file — they explain the concept being demonstrated</li>
          <li>→ Try adding a new field to the Todo (e.g. priority) and trace the change through all files</li>
          <li>→ Try creating a new page (e.g. /stats) and see how routing works automatically</li>
        </ul>
      </div>

      <Link
        href="/todos"
        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors w-fit"
      >
        Go to Todos →
      </Link>
    </div>
  );
}
