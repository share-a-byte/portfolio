import { notFound } from "next/navigation";
import ShelfEditor from "./shelf-editor";

export const metadata = {
  title: "Manage my bookshelf",
  robots: { index: false, follow: false },
};

export default function BookshelfAdmin() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className="min-h-screen bg-black px-5 py-12 text-white">
      <div className="mx-auto max-w-xl">
        <a className="text-sm text-indigo-300 hover:underline" href="/#bookshelf">
          ← View public shelf
        </a>
        <h1 className="mt-6 mb-8 text-4xl font-bold tracking-tight">My Bookshelf</h1>
        <ShelfEditor />
      </div>
    </main>
  );
}
