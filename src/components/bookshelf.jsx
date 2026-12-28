import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Library } from "lucide-react";
import books from "@/data/books.json";
import BookSpine from "./book-spine";
import BookCover from "./book-cover";
import styles from "./bookshelf.module.css";

export default function Bookshelf() {
  const [selected, setSelected] = useState(0);
  const shelf = useRef(null);
  const book = books[selected] || books[0];

  function select(index) {
    setSelected(index);
    requestAnimationFrame(() => {
      shelf.current?.children[index]?.scrollIntoView({
        block: "nearest", inline: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  }

  return (
    <section id="bookshelf" className="pt-12 md:pt-24 lg:pt-32 text-center text-white">
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
        My Bookshelf
      </h2>
      {!book ? (
        <div className="mt-8 text-zinc-400">
          <Library aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-indigo-300" />
          <p>My first book is coming soon.</p>
        </div>
      ) : (
        <div className="mx-auto mt-4 max-w-5xl">
          <div className={styles.shelf} ref={shelf}>
            {books.map((item, index) => (
              <button
                key={item.id}
                className={styles.book}
                aria-label={`${item.title} by ${item.author}`}
                aria-pressed={item === book}
                title={item.title}
                onClick={() => select(index)}
              >
                {item === book ? <BookCover book={item} /> : <BookSpine book={item} />}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-3 px-4">
            {books.length > 1 && (
              <button className={styles.arrow} aria-label="Previous book"
                onClick={() => select((selected + books.length - 1) % books.length)}>
                <ChevronLeft aria-hidden="true" />
              </button>
            )}
            <div aria-live="polite" className="min-w-0 flex-1 break-words">
              <h3 className="text-xl font-bold">{book.title}</h3>
              <p className="text-zinc-300">{book.author}{book.year ? ` · ${book.year}` : ""}</p>
              <a href={`https://openlibrary.org/works/${book.id}`} target="_blank"
                rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-indigo-300 hover:underline">
                Open Library <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            {books.length > 1 && (
              <button className={styles.arrow} aria-label="Next book"
                onClick={() => select((selected + 1) % books.length)}>
                <ChevronRight aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
