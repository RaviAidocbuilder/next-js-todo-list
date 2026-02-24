// This file defines the shape of a Todo object used throughout the app.
// Using TypeScript interfaces helps catch bugs at compile time.

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface List {
  id: number;
  name: string;
  description: string;
}
