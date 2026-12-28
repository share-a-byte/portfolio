"use client";

import { useEffect, useRef, useState } from "react";
import { coverColors } from "@/lib/cover-colors";
import BookCover from "@/components/book-cover";

const button = "rounded-lg bg-indigo-200 px-4 py-3 font-semibold text-black hover:bg-indigo-100 disabled:opacity-60";
const input = "w-full min-w-0 rounded-lg border border-zinc-600 bg-zinc-950 p-3 focus:outline-indigo-300";

async function request(action, data = {}, signal = undefined) {
  const response = await fetch("/api/bookshelf/admin", {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...data }),
  });
  const result = await response.json();
  if (!response.ok) {
    throw Object.assign(new Error(result.error), { status: response.status });
  }
  return result;
}

export default function ShelfEditor() {
  const [signedIn, setSignedIn] = useState(false);
  const [books, setBooks] = useState([]);
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(true);
  const [searching, setSearching] = useState(false);
  const pendingSearch = useRef(null);

  useEffect(() => {
    if (!signedIn) {
      setSearching(false);
      setResults([]);
    }
    return () => pendingSearch.current?.abort();
  }, [signedIn]);

  async function run(task) {
    setBusy(true);
    setMessage("");
    try {
      await task();
    } catch (error) {
      if (error.status === 401) setSignedIn(false);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function initialize({ signedIn, books }) {
    setSignedIn(signedIn);
    setBooks(books);
  }

  useEffect(() => {
    run(async () => initialize(await request("status")));
  }, []);

  function search(value, delay = 0) {
    pendingSearch.current?.abort();
    const query = value.trim();
    setResults([]);
    setMessage("");
    setSearching(false);
    if (!query) return;

    const controller = new AbortController();
    const { signal } = controller;
    pendingSearch.current = controller;
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const matches = await request("search", { query }, signal);
        if (signal.aborted) return;
        setResults(matches);
        if (!matches.length) setMessage("No matches. Try another title, author, or ISBN.");
      } catch (error) {
        if (signal.aborted) return;
        if (error.status === 401) setSignedIn(false);
        setMessage(error.message || "Search failed. Please try again.");
      } finally {
        if (!signal.aborted) setSearching(false);
      }
    }, delay);
    signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
  }

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = form.get("value");
    if (signedIn) {
      if (!searching) search(value);
      return;
    }
    event.currentTarget.reset();
    run(async () => initialize(await request("login", { email: form.get("email"), password: value })));
  }

  function add(book) {
    run(async () => {
      const colors = await coverColors(book.cover);
      const result = await request("add", { book: { ...book, colors } });
      setBooks(result.books);
      setMessage(`Added “${book.title}” to your shelf.`);
    });
  }

  function remove(book) {
    if (!window.confirm(`Remove “${book.title}” from your public shelf?`)) return;
    run(async () => {
      const result = await request("remove", { id: book.id });
      setBooks(result.books);
      setMessage(`Removed “${book.title}”.`);
    });
  }

  function logout() {
    run(async () => {
      await request("logout");
      setSignedIn(false);
      setBooks([]);
    });
  }

  function renderBooks(items, isResult) {
    return (
      <ul className="divide-y divide-zinc-800">
        {items.map(book => {
          const onShelf = isResult && books.some(item => item.id === book.id);
          return (
            <li key={book.id} className="flex items-center gap-3 py-4">
              <span className="h-[72px] w-12 shrink-0 overflow-hidden rounded">
                <BookCover book={book} />
              </span>
              <div className="min-w-0 flex-1 break-words">
                <p className="font-semibold">{book.title}</p>
                <p className="text-sm text-zinc-400">
                  {book.author}{book.year ? ` · ${book.year}` : ""}
                </p>
              </div>
              <button
                className="shrink-0 py-3 text-sm text-indigo-200 hover:underline disabled:text-zinc-500"
                disabled={busy || onShelf}
                onClick={() => isResult ? add(book) : remove(book)}
              >
                {isResult ? (onShelf ? "On shelf" : "+ Add") : "Remove"}
              </button>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <>
      <form onSubmit={submit} key={String(signedIn)}>
        {!signedIn && (
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block">Admin email</label>
            <input
              required id="email" name="email" className={input}
              type="email" autoComplete="username" maxLength={254}
            />
          </div>
        )}
        <div className="mb-2 flex justify-between">
          <label htmlFor="value">{signedIn ? "Search Open Library" : "Admin password"}</label>
          {signedIn && (
            <button type="button" disabled={busy} onClick={logout} className="text-indigo-300">
              Sign out
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <input
            required id="value" name="value" className={input}
            type={signedIn ? "search" : "password"}
            onChange={signedIn ? event => search(event.target.value, 450) : undefined}
            autoComplete={signedIn ? "off" : "current-password"}
            maxLength={signedIn ? 160 : 256}
            placeholder={signedIn ? "Title, author, or ISBN" : ""}
          />
          <button type="submit" className={button + " shrink-0"} disabled={busy || searching}>
            {signedIn ? "Search" : "Sign in"}
          </button>
        </div>
      </form>
      <p className="my-4 text-indigo-200" role="status">{busy ? "Loading…" : searching ? "Searching…" : message}</p>
      {signedIn && (
        <>
          <p className="text-sm text-zinc-400">
            Changes appear on your public shelf as soon as you save them.
          </p>
          {renderBooks(results, true)}
          <h2 className="mt-8 text-xl font-bold">On my shelf ({books.length})</h2>
          {renderBooks(books, false)}
        </>
      )}
    </>
  );
}
