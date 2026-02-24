"use client";

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Reusable Component + Active Link Highlighting
//
// This Navbar is defined ONCE and reused on every page via layout.tsx.
// usePathname() tells us the current URL so we can highlight the active link.
// Link from next/link does client-side navigation (no full page reload).
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTodos } from "@/context/TodoContext";

export default function Navbar() {
  const pathname = usePathname();
  const { todos } = useTodos();
  const pendingCount = todos.filter((t) => !t.completed).length;

  const links = [
    { href: "/", label: "Home" },
    { href: "/todos", label: "Todos" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-bold text-lg text-indigo-600 tracking-tight">
          ✅ TodoApp
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                  {/* Show pending count badge on Todos link */}
                  {link.href === "/todos" && pendingCount > 0 && (
                    <span className="ml-1.5 bg-indigo-600 text-white text-xs rounded-full px-1.5 py-0.5">
                      {pendingCount}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
