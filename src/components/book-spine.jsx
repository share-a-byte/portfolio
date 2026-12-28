import Image from "next/image";
import { Cormorant_Garamond, Karla, Space_Mono } from "next/font/google";
import { useState } from "react";
import styles from "./bookshelf.module.css";

const serif = Cormorant_Garamond({ weight: "500", subsets: ["latin"], preload: false });
const sans = Karla({ subsets: ["latin"], preload: false });
const mono = Space_Mono({ weight: "400", subsets: ["latin"], preload: false });

const bindings = [
  { font: sans, uppercase: true },
  { font: serif, uppercase: false },
  { font: serif, uppercase: true },
  { font: sans, uppercase: false },
  { font: mono, uppercase: true },
  { font: serif, uppercase: false },
  { font: mono, uppercase: false },
];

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
  const { font, uppercase } = bindings[seed % bindings.length];
  const longTitle = book.title.length > 22;
  const height = 240 + seed % 40;
  const width = (longTitle ? 51 : 43) + seed % 10;
  const available = height - 66;
  const glyphWidth = font === mono ? 0.62 : uppercase ? 0.71 : 0.55;
  const lines = longTitle ? 2 : 1;
  const size = Math.min(
    longTitle ? width * 0.27 : 18,
    available * lines / (book.title.length * glyphWidth)
  );
  const names = book.author.split(",")[0].trim().split(/\s+/);
  const fullAuthor = book.title.length <= 14 && names.join(" ").length <= 24;
  const surname = names[names.length - 1].normalize();
  const author = surname.length > 1 && surname.length * 5 <= width - 7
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
          className={`${styles.title} ${font.className}`}
          style={{
            fontSize: Math.max(11, size),
            fontWeight: font === sans ? 700 : undefined,
            letterSpacing: font === serif ? "0.06em" : "0.02em",
            textTransform: uppercase ? "uppercase" : "none",
          }}
        >
          <span>{book.title}</span>
          {fullAuthor && (
            <small className={`${styles.author} ${sans.className}`}>{names.join(" ")}</small>
          )}
        </span>
        {!fullAuthor && (
          <span className={`${styles.author} ${sans.className}`}>{author}</span>
        )}
      </span>
    </span>
  );
}
