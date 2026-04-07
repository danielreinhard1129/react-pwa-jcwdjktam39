import Dexie, { type Table } from "dexie";
import type { Todo } from "../types/todo";

class TodosDatabase extends Dexie {
  todos!: Table<Todo, number>;

  constructor() {
    super("TodosDB");
    this.version(1).stores({
      todos: "++id", // ++id = autoincrement
    });
  }
}

export const db = new TodosDatabase();
