import { readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";

const filename = path.join(process.cwd(), "src", "data", "books.json");

export function listBooks() {
  return JSON.parse(readFileSync(filename, "utf8"));
}

export function updateBooks(action, book) {
  const books = listBooks();
  if (action === "add" && books.some(item => item.id === book.id)) return null;
  const updated = action === "add"
    ? [book, ...books]
    : books.filter(item => item.id !== book.id);
  // Replace the file in one step so Next never imports a partial JSON document.
  const temp = filename + ".tmp";
  writeFileSync(temp, JSON.stringify(updated, null, 2) + "\n");
  renameSync(temp, filename);
  return updated;
}
