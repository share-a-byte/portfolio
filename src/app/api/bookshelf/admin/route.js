import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { listBooks, updateBooks } from "@/lib/bookshelf-store";

// Local development reloads modules when the shelf file changes.
const auth = (globalThis.bookshelfAuth ??= { attempts: 0, resetAt: 0 });
const cookie = "bookshelf_session";
const lifetime = 3600;
const config = process.env.BOOKSHELF_PASSWORD_HASH;
const workId = /^OL\d{1,14}W$/;

function error(message, status) {
  return Response.json({ error: message }, { status });
}

function setCookie(value, maxAge) {
  cookies().set(cookie, value, {
    path: "/api/bookshelf/admin", httpOnly: true, sameSite: "strict",
    maxAge,
  });
}

function digest(value) {
  return createHash("sha256").update(config).update(value).digest("hex");
}

async function login(password) {
  if (Date.now() >= auth.resetAt) {
    auth.attempts = 0;
    auth.resetAt = Date.now() + 60000;
  }
  if (++auth.attempts > 10) return error("Try again in a minute.", 429);
  if (typeof password !== "string" || !password || password.length > 256) {
    return error("Enter your password.", 400);
  }
  const [salt, hash] = config.split(":");
  const candidate = await promisify(scrypt)(password, salt, 64);
  if (!timingSafeEqual(candidate, Buffer.from(hash, "hex"))) {
    return error("Incorrect password.", 401);
  }
  const session = randomBytes(32).toString("hex");
  auth.session = digest(session);
  auth.expires = Date.now() + lifetime * 1000;
  setCookie(session, lifetime);
  return Response.json({ signedIn: true, books: listBooks() });
}

async function search(query) {
  if (typeof query !== "string" || !query.trim() || query.length > 160) {
    return error("Enter a title, author, or ISBN.", 400);
  }
  const params = new URLSearchParams({
    q: query.trim(), fields: "key,title,author_name,cover_i,first_publish_year,isbn", limit: "12",
  });
  try {
    const response = await fetch(`https://openlibrary.org/search.json?${params}`, {
      headers: { "User-Agent": "VaniRameshPortfolio/1.0 (Bookshelf)" },
      signal: AbortSignal.timeout(12000),
      next: { revalidate: 86400 },
    });
    if (!response.ok) throw new Error();
    const { docs } = await response.json();
    const isbn = query.replace(/[ -]/g, "");
    return Response.json(docs.map(doc => ({
      id: doc.key.split("/").pop(),
      title: doc.title?.slice(0, 300),
      author: doc.author_name?.slice(0, 3).join(", ").slice(0, 240) || "Unknown author",
      cover: doc.cover_i || null,
      year: doc.first_publish_year || null,
      isbn: doc.isbn?.includes(isbn) && /^97[89]\d{10}$/.test(isbn)
        ? isbn
        : doc.isbn?.find(value => /^97[89]\d{10}$/.test(value)) || null,
    })).filter(validBook));
  } catch {
    return error("Open Library is unavailable. Try again shortly.", 502);
  }
}

function validBook(book) {
  return typeof book?.id === "string" && workId.test(book.id)
    && typeof book.title === "string" && book.title.trim() && book.title.length <= 300
    && typeof book.author === "string" && book.author.trim() && book.author.length <= 240
    && (book.cover === null || (Number.isSafeInteger(book.cover) && book.cover > 0))
    && (book.isbn === null || (typeof book.isbn === "string" && /^97[89]\d{10}$/.test(book.isbn)))
    && (book.year === null || Number.isInteger(book.year));
}

export async function POST(request) {
  const host = request.headers.get("host") || "";
  if (process.env.NODE_ENV !== "development" || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) {
    return error("Not found.", 404);
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json"
      || (request.headers.has("origin") && request.headers.get("origin") !== `http://${host}`)) {
    return error("Invalid request.", 403);
  }
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(config || "")) {
    return error("Bookshelf sign-in is not configured.", 503);
  }
  const body = await request.json().catch(() => null);
  if (!body?.action) return error("Invalid request.", 400);
  try {
    if (body.action === "login") return await login(body.password);
    const session = cookies().get(cookie)?.value;
    const signedIn = Boolean(session && Date.now() < auth.expires && digest(session) === auth.session);
    if (body.action === "status") {
      return Response.json({ signedIn, books: signedIn ? listBooks() : [] });
    }
    if (!signedIn) return error("Please sign in again.", 401);

    switch (body.action) {
      case "logout":
        auth.session = null;
        setCookie("", 0);
        return Response.json({ signedIn: false });
      case "search":
        return await search(body.query);
      case "add": {
        if (!validBook(body.book)) return error("Invalid book.", 400);
        const { id, title, author, cover, year, isbn } = body.book;
        const book = { id, isbn, title, author, cover, year };
        const { base, accent } = body.book.colors || {};
        const hex = /^#[a-f0-9]{6}$/i;
        if (typeof base === "string" && typeof accent === "string" && hex.test(base) && hex.test(accent)) {
          book.colors = { base, accent };
        }
        const books = updateBooks("add", book);
        if (!books) return error("Already on your shelf.", 409);
        return Response.json({ books }, { status: 201 });
      }
      case "remove":
        if (typeof body.id !== "string" || !workId.test(body.id)) return error("Invalid book.", 400);
        return Response.json({ books: updateBooks("remove", { id: body.id }) });
      default:
        return error("Unknown action.", 400);
    }
  } catch {
    return error("Bookshelf storage is unavailable. Check the server configuration.", 503);
  }
}
