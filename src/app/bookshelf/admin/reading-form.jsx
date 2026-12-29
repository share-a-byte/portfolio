import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";

const field = "mt-1.5 block w-full min-w-0 rounded-lg border border-white/20 bg-black/40 p-2 text-base";
const link = "text-purple-200 hover:underline";

export default function ReadingForm({ book, isResult, busy, onSave, onCancel }) {
  const [progress, setProgress] = useState(String(book.progress ?? ""));
  const [start, setStart] = useState(book.started_on ?? "");
  const [finish, setFinish] = useState(book.finished_on ?? "");
  const [quotes, setQuotes] = useState(() =>
    (book.favorite_quotes?.length ? book.favorite_quotes : [""]).map((text, id) => ({ id, text }))
  );
  const nextId = useRef(quotes.length);
  const percent = finish ? "100" : progress;

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const rating = form.get("rating");
    onSave({
      progress: percent === "" ? null : Number(percent),
      started_on: start || null,
      finished_on: finish || null,
      rating: rating ? Number(rating) : null,
      review: form.get("review"),
      favorite_quotes: form.getAll("quote"),
    });
  }

  return (
    <form className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-sm" onSubmit={submit}>
      <fieldset disabled={busy} className="min-w-0 space-y-4">
        <legend className="sr-only">Reading details for {book.title}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="min-w-0">Started
            <input className={field} type="date" value={start} max={finish || undefined}
              onChange={event => setStart(event.target.value)} />
          </label>
          <label className="min-w-0">Finished
            <input className={field} type="date" value={finish} min={start || undefined}
              onChange={event => setFinish(event.target.value)} />
          </label>
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>Reading progress</span>
            <div className="flex items-center gap-2">
              {!finish && progress !== "" && (
                <button type="button" className={link} onClick={() => setProgress("")}>Clear progress</button>
              )}
              <input type="number" min="0" max="100" aria-label="Percent read" placeholder="—"
                className="w-[4.5rem] rounded-lg border border-white/20 bg-black/40 p-2 text-base"
                value={percent} disabled={!!finish} onChange={event => setProgress(event.target.value)} />
              %
            </div>
          </div>
          {finish ? (
            <p className="mt-1 text-zinc-400">Clear the finish date to change progress.</p>
          ) : (
            <input type="range" min="0" max="100" value={percent || 0}
              onChange={event => setProgress(event.target.value)} aria-label="Reading progress"
              aria-valuetext={percent === "" ? "Untracked" : `${percent}%`}
              className="mt-2 h-7 w-full accent-purple-300" />
          )}
        </div>
        <label className="block">My rating
          <select className={field} name="rating" defaultValue={book.rating ?? ""}>
            <option value="">Unrated</option>
            {Array.from({ length: 11 }, (_, i) => (10 - i) / 2).map(score => (
              <option key={score} value={score}>{score} / 5</option>
            ))}
          </select>
        </label>
        <div>
          <label htmlFor="book-review">My review</label>
          <textarea id="book-review" name="review" className={field} rows={4} defaultValue={book.review ?? ""} />
        </div>
        <div>
          <p>Favorite quotes</p>
          {quotes.map(({ id, text }, index) => (
            <div key={id} className="flex items-start gap-2">
              <textarea className={field} name="quote" aria-label={`Quote ${index + 1}`}
                defaultValue={text} rows={2} placeholder="One quote per box" />
              <button type="button" className="mt-2 p-2 text-zinc-400 hover:text-white"
                aria-label={`Remove quote ${index + 1}`}
                onClick={() => setQuotes(quotes.filter(quote => quote.id !== id))}>
                <X size={18} />
              </button>
            </div>
          ))}
          <button type="button" className={`${link} inline-flex items-center gap-1 py-2`}
            onClick={() => setQuotes([...quotes, { id: nextId.current++, text: "" }])}>
            <Plus size={16} /> Add quote
          </button>
        </div>
        <p className="text-zinc-400">Saved details are public on your bookshelf.</p>
        <div className="flex flex-wrap items-center justify-end gap-4">
          <button type="button" className={link} onClick={onCancel}>Cancel</button>
          <button type="submit" className="pill primary disabled:opacity-60">
            {isResult ? "Add to shelf" : "Save changes"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
