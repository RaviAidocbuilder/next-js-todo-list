// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT: Root Layout
//
// layout.tsx is special in Next.js App Router. It wraps EVERY page in your app.
// Anything you put here (like Navbar) appears on ALL pages automatically.
//
// TodoProvider wraps everything so that Context is available app-wide.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { TodoProvider } from "@/context/TodoContext";
import Navbar from "@/components/Navbar";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TodoApp — Learn Next.js",
  description: "A todo app to learn Next.js routing, components, and state management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased bg-gray-50 min-h-screen`}>
        {/* TodoProvider makes todo state available to ALL components below */}
        <TodoProvider>
          {/* Navbar renders on every page because it lives in the layout */}
          <Navbar />
          {/* `children` is replaced by whatever page the user is on */}
          <main className="max-w-4xl mx-auto px-4 py-8">
            {children}
          </main>
        </TodoProvider>
      </body>
    </html>
  );
}
