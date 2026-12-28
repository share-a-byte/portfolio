import Image from "next/image";
import { useState } from "react";
import styles from "./bookshelf.module.css";

const fallback = { base: "#254455", accent: "#f1cc83" };

function inkColor(hex) {
  const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#141211" : "#fffaf0";
}

export default function BookSpine({ book }) {
  const [failed, setFailed] = useState(false);
  const { base, accent } = book.colors || fallback;
  // Keep the binding consistent when new books are added or the shelf is reordered.
  const seed = Number(book.id.slice(2, -1));
  const longTitle = book.title.length > 22;
  const height = 240 + seed % 40;
  const width = (longTitle ? 51 : 43) + seed % 10;
  const names = book.author.split(",")[0].trim().split(/\s+/);
  const surname = names[names.length - 1].normalize();
  const author = surname.length > 1 && surname.length * 7 <= width - 8
    ? surname
    : names.slice(0, 3).map(name => name[0]).join(" · ");

  return (
    <span
      className={styles.binding}
      style={{
        "--base": base,
        "--accent": accent,
        "--ink": inkColor(base),
        "--height": height + "px",
        "--width": width + "px",
        "--tilt": ((seed % 5) - 2) * 0.24 + "deg",
      }}
    >
      <span className={styles.spine}>
        {book.cover && !failed && (
          <Image
            unoptimized
            src={`https://covers.openlibrary.org/b/id/${book.cover}-M.jpg?default=false`}
            alt=""
            width={200}
            height={300}
            className={styles.art}
            draggable={false}
            onError={() => setFailed(true)}
          />
        )}
        <span
          className={styles.title}
          style={{
            fontFamily: seed % 3 ? "Georgia, serif" : "inherit",
            fontSize: longTitle ? (book.title.length > 38 ? 12 : 14) : (book.title.length > 16 ? 16 : 19),
            fontWeight: seed % 2 ? 700 : 600,
          }}
        >
          {book.title}
        </span>
        <span className={styles.author}>{author}</span>
      </span>
    </span>
  );
}
