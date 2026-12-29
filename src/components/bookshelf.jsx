import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Library, Star, StarHalf } from "lucide-react";
import BookSpine from "./book-spine";
import BookCover from "./book-cover";
import { Dialog } from "./modal";
import styles from "./bookshelf.module.css";

function readingStatus(book) {
  return book.progress != null && book.progress < 100
    ? `Currently reading · ${book.progress}%`
    : "";
}

const calendar = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function Rating({ rating, compact = false }) {
  if (rating == null) return null;
  const size = compact ? 16 : 21;
  return (
    <p className={`flex items-center justify-center gap-2.5 text-sm ${compact ? "mt-2" : "mt-3 sm:justify-start"}`}>
      <span aria-hidden="true" className="flex gap-1 text-[#ffda91]">
        {[1, 2, 3, 4, 5].map(star => (
          <span key={star} className="relative">
            <Star size={size} strokeWidth={1.5} fill="currentColor"
              className={rating < star ? "text-white/20" : undefined} />
            {rating === star - 0.5 && (
              <StarHalf size={size} strokeWidth={1.5} fill="currentColor" className="absolute inset-0" />
            )}
          </span>
        ))}
      </span>
      <span className="whitespace-nowrap font-semibold tabular-nums">
        <span className="sr-only">My rating </span>{rating}<span className="font-normal text-zinc-400"> / 5</span>
      </span>
    </p>
  );
}

function ReadingDates({ book }) {
  const { started_on: start, finished_on: finish } = book;
  const dates = [
    start && `Started ${calendar.format(new Date(start))}`,
    finish && `Finished ${calendar.format(new Date(finish))}`,
  ].filter(Boolean);

  if (!dates.length) return null;
  return (
    <p className="mt-1 text-sm text-zinc-400">
      {dates.map((date, index) => (
        <span className="block sm:inline" key={date}>
          {index > 0 && <span className="hidden sm:inline"> · </span>}
          {date}
        </span>
      ))}
    </p>
  );
}

function BookDetails({ book, onClose }) {
  const { progress, review, favorite_quotes: quotes } = book;

  return (
    <Dialog titleId="book-title" closeLabel="Close book details" onClose={onClose}>
      <div className="space-y-6 break-words p-6 sm:p-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-7 sm:text-left">
          <div aria-hidden="true" className="aspect-[2/3] w-28 shrink-0 overflow-hidden rounded shadow-xl sm:w-40">
            <BookCover book={book} />
          </div>
          <div className="min-w-0 max-w-full sm:pr-8">
            <h2 id="book-title" className={styles.bookTitle}>{book.title}</h2>
            <p className="mt-1.5 text-lg text-purple-200">{book.author}</p>
            <Rating rating={book.rating} />
            <div className="mt-4 space-y-0.5 text-sm text-zinc-400">
              {book.year != null && <p>First published {book.year}</p>}
              {book.isbn && <p>ISBN <span className="tabular-nums">{book.isbn}</span></p>}
            </div>
            <a href={`https://openlibrary.org/works/${book.id}`} target="_blank"
              rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-purple-200 hover:underline">
              Open Library <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        {(progress != null || book.started_on || book.finished_on) && (
          <div className="border-t border-white/10 pt-4 text-sm">
            {progress != null && progress < 100 && (
              <div className="font-medium text-purple-200">
                <p className="flex justify-between"><span>Currently reading</span><span>{progress}%</span></p>
                <div className="my-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div className="h-full rounded-full bg-purple-300" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
            {progress === 100 && !book.finished_on && <p className="text-purple-200">Finished · 100%</p>}
            <ReadingDates book={book} />
          </div>
        )}
        {review && (
          <section>
            <h3 className="eyebrow">My review</h3>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed text-zinc-200">{review}</p>
          </section>
        )}
        {quotes?.length > 0 && (
          <section className="space-y-3">
            <h3 className="eyebrow">Favorite quotes</h3>
            {quotes.map((quote, index) => (
              <blockquote key={index} className="whitespace-pre-wrap border-l-2 border-purple-300/60 pl-4 font-serif text-lg italic text-zinc-300">
                {quote}
              </blockquote>
            ))}
          </section>
        )}
      </div>
    </Dialog>
  );
}

export default function Bookshelf() {
  const [books, setBooks] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const shelf = useRef(null);
  const selected = Math.max(0, books?.findIndex(book => book.id === selectedId) ?? 0);
  const book = books?.[selected];

  useEffect(() => {
    let controller;
    async function refresh() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const response = await fetch("/api/bookshelf", { signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!signal.aborted) {
          setBooks(data);
          setUnavailable(false);
        }
      } catch {
        if (!signal.aborted) setUnavailable(true);
      }
    }

    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      controller?.abort();
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  function select(index, { openDetails = false } = {}) {
    setSelectedId(books[index].id);
    setDetailsOpen(openDetails);
    if (index === selected && openDetails) return;
    requestAnimationFrame(() => {
      shelf.current?.children[index]?.scrollIntoView({
        block: "nearest", inline: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  }

  return (
    <section id="bookshelf" className="wrap pt-16 md:pt-24 text-center">
      <h2 className="display">
        My <em>bookshelf</em>
      </h2>
      {!book ? (
        <div className="mt-8 text-zinc-400">
          <Library aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-purple-200" />
          <p role="status">
            {unavailable ? "The shelf is temporarily unavailable." :
              books ? "My first book is coming soon." : "Loading books…"}
          </p>
        </div>
      ) : (
        <div className="mx-auto mt-4 max-w-5xl">
          <div className={styles.shelf} ref={shelf}>
            {books.map((item, index) => {
              const status = readingStatus(item);
              return (
                <button
                  key={item.id}
                  className={status ? `${styles.book} ${styles.reading}` : styles.book}
                  style={status ? { "--progress": `${item.progress}%` } : undefined}
                  aria-label={`${item.title} by ${item.author}${status ? `, ${status}` : ""}`}
                  aria-current={item === book}
                  aria-haspopup="dialog"
                  title={status ? `${item.title} · ${status}` : item.title}
                  onClick={() => select(index, { openDetails: true })}
                >
                  {item === book ? <BookCover book={item} /> : <BookSpine book={item} />}
                </button>
              );
            })}
          </div>
          <div className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-2 sm:gap-3 sm:px-4">
            {books.length > 1 && (
              <button className={styles.arrow} aria-label="Previous book"
                onClick={() => select((selected + books.length - 1) % books.length)}>
                <ChevronLeft aria-hidden="true" />
              </button>
            )}
            <div aria-live="polite" className="min-w-0 flex-1 break-words">
              <h3 className="text-xl font-semibold">{book.title}</h3>
              <p className="text-zinc-300">{book.author}{book.year ? ` · ${book.year}` : ""}</p>
              {readingStatus(book) && (
                <p className="mt-1 text-sm font-medium text-purple-200">{readingStatus(book)}</p>
              )}
              <Rating rating={book.rating} compact />
              <ReadingDates book={book} />
              <button className="pill mt-3" aria-haspopup="dialog"
                onClick={() => select(selected, { openDetails: true })}>
                <BookOpen size={17} aria-hidden="true" /> Book details
              </button>
            </div>
            {books.length > 1 && (
              <button className={styles.arrow} aria-label="Next book"
                onClick={() => select((selected + 1) % books.length)}>
                <ChevronRight aria-hidden="true" />
              </button>
            )}
          </div>
          {detailsOpen && book.id === selectedId && (
            <BookDetails book={book} onClose={() => setDetailsOpen(false)} />
          )}
        </div>
      )}
    </section>
  );
}
