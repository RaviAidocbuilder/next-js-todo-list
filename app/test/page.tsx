"use client";
import TodoList from "@/components/test/TestComp";
import Link from "next/link";
import { List } from "@/types/todo";
import { useState } from "react";

const arr: List[] = [
  {
    name: "Ravi",
    id: 1,
    description: "this is description",
  },
  {
    name: "Nitin",
    id: 2,
    description: "this is description",
  },
  {
    name: "vijay",
    id: 3,
    description: "this is description",
  },
];
const users: List[] = [
  {
    name: "Todo - 1",
    id: 1,
    description: "this is description",
  },
  {
    name: "Todo - 2",
    id: 2,
    description: "this is description",
  },
];

export default function TestPage() {
  const [selected, setSelected] = useState<List | null>(null);
  const handleSelect = (todo: List) => {
    setSelected(todo);
    console.log("Selected: ", todo.name);
  };
  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          This is test page
        </h1>
      </div>

      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
        <h2 className="font-semibold text-indigo-800 mb-2 text-sm">
          💡 Tips for Learning
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm text-indigo-700">
          <li>
            → Open browser DevTools and watch the Network tab while navigating
            pages
          </li>
          <li>
            → Read the comments in each file — they explain the concept being
            demonstrated
          </li>
          <li>
            → Try adding a new field to the Todo (e.g. priority) and trace the
            change through all files
          </li>
          <li>
            → Try creating a new page (e.g. /stats) and see how routing works
            automatically
          </li>
        </ul>
      </div>
      <div className="grid grid-cols-1 gap-2 mt-4">
        {arr.map((a) => (
          <div key={a.id}>
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <span>{a.id}</span>
              {a.name}
            </h2>
            <p>{a.description}</p>
          </div>
        ))}
      </div>
      <TodoList
        todos={users}
        title={selected?.name ?? ""}
        onSelect={handleSelect}
      />
      {selected && (
        <p>
          You selected: <strong>{selected.name}</strong>
        </p>
      )}
      <Link
        href="/todos"
        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors w-fit"
      >
        Go to Todos →
      </Link>
    </div>
  );
}
