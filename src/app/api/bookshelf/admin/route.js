import { cookies } from "next/headers";
import { isAdmin, listBooks, supabase } from "@/lib/bookshelf-store";

const cookie = "bookshelf_session";
const workId = /^OL\d{1,14}W$/;

function error(message, status) {
  return Response.json({ error: message }, { status });
}

function setCookie(value, maxAge) {
  cookies().set(cookie, value, {
    path: "/api/bookshelf/admin", httpOnly: true, sameSite: "strict",
    secure: process.env.NODE_ENV === "production", maxAge,
  });
}

async function login(email, password) {
  if (typeof email !== "string" || !email.trim() || email.length > 254 ||
      typeof password !== "string" || !password || password.length > 256) {
    return error("Enter your email and password.", 400);
  }

  const response = await supabase("/auth/v1/token?grant_type=password", {
    method: "POST", body: { email: email.trim(), password },
  });
  if (response.status === 429) return error("Too many attempts. Please try again later.", 429);
  if (response.status >= 500) return error("Sign-in is temporarily unavailable.", 503);
  if (!response.ok) return error("Unable to sign in with these credentials.", 401);

  const { access_token: token, expires_in: seconds } = await response.json();
  if (!(await isAdmin(token))) return error("This account cannot edit the shelf.", 403);
  setCookie(token, Math.min(seconds, 3600));
  return Response.json({ signedIn: true, books: await listBooks() });
}

async function save(token, book) {
  const response = await supabase("/rest/v1/bookshelf_books", {
    method: "POST", token, body: book,
  });
  if (response.status === 409) return error("Already on your shelf.", 409);
  if (!response.ok) return error("Could not add this book.", response.status);
  return Response.json({ books: await listBooks() }, { status: 201 });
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

function validDate(value) {
  if (value == null) return true;
  if (typeof value !== "string" || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Omitted fields stay unchanged on PATCH. Explicit nulls clear optional values.
function readingDetails({ progress, started_on, finished_on, rating, review, favorite_quotes }) {
  if (progress != null && (!Number.isInteger(progress) || progress < 0 || progress > 100)) {
    return { problem: "Enter a whole percentage from 0 to 100." };
  }
  if (!validDate(started_on) || !validDate(finished_on)) {
    return { problem: "Enter a valid reading date." };
  }
  if (started_on && finished_on && started_on > finished_on) {
    return { problem: "The finish date cannot be before the start date." };
  }
  if (rating != null && (typeof rating !== "number" || rating < 0 || rating > 5 || !Number.isInteger(rating * 2))) {
    return { problem: "Rate the book from 0 to 5 in half-star steps." };
  }
  if (review != null && typeof review !== "string") return { problem: "Invalid review." };
  if (favorite_quotes !== undefined && (!Array.isArray(favorite_quotes) ||
      !favorite_quotes.every(quote => typeof quote === "string"))) {
    return { problem: "Enter each quote as text." };
  }
  return {
    details: {
      progress: finished_on ? 100 : progress,
      started_on, finished_on, rating,
      review: review === undefined ? undefined : review?.trim() || null,
      favorite_quotes: favorite_quotes?.map(quote => quote.trim()).filter(Boolean),
    },
  };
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
  const origin = request.headers.get("origin");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json"
      || (origin && origin !== `${request.nextUrl.protocol}//${request.headers.get("host")}`)) {
    return error("Invalid request.", 403);
  }
  const body = await request.json().catch(() => null);
  if (!body?.action) return error("Invalid request.", 400);
  try {
    if (body.action === "login") return await login(body.email, body.password);
    const token = cookies().get(cookie)?.value;
    if (body.action === "logout") {
      setCookie("", 0);
      if (token) {
        await supabase("/auth/v1/logout?scope=local", { method: "POST", token }).catch(() => {});
      }
      return Response.json({ signedIn: false });
    }

    const signedIn = await isAdmin(token);
    if (body.action === "status") {
      return Response.json({ signedIn, books: signedIn ? await listBooks() : [] });
    }
    if (!signedIn) return error("Please sign in again.", 401);

    switch (body.action) {
      case "search":
        return await search(body.query);
      case "add": {
        if (!validBook(body.book)) return error("Invalid book.", 400);
        const { id, title, author, cover, year, isbn } = body.book;
        const { details, problem } = readingDetails(body.book);
        if (problem) return error(problem, 400);
        const book = { id, isbn, title, author, cover, year, ...details };
        const { base, accent } = body.book.colors || {};
        const hex = /^#[a-f0-9]{6}$/i;
        if (typeof base === "string" && typeof accent === "string" && hex.test(base) && hex.test(accent)) {
          book.colors = { base, accent };
        }
        return await save(token, book);
      }
      case "progress":
      case "update": {
        const { id } = body;
        if (typeof id !== "string" || !workId.test(id)) return error("Invalid book.", 400);
        const changes = body.action === "progress" ? { progress: body.progress } : body;
        const { details, problem } = readingDetails(changes);
        if (problem) return error(problem, 400);
        if (Object.values(details).every(value => value === undefined)) return error("No changes provided.", 400);
        const result = await supabase(`/rest/v1/bookshelf_books?id=eq.${id}`, {
          method: "PATCH", token, body: details,
        });
        if (!result.ok) return error("Could not update reading details. Check your dates and progress.", result.status);
        const books = await listBooks();
        if (!books.some(book => book.id === id)) return error("Book is no longer on the shelf.", 404);
        return Response.json({ books });
      }
      case "remove": {
        if (typeof body.id !== "string" || !workId.test(body.id)) return error("Invalid book.", 400);
        const result = await supabase(`/rest/v1/bookshelf_books?id=eq.${body.id}`, {
          method: "DELETE", token,
        });
        if (!result.ok) return error("Could not remove this book.", result.status);
        return Response.json({ books: await listBooks() });
      }
      default:
        return error("Unknown action.", 400);
    }
  } catch {
    return error("Bookshelf storage is unavailable. Check the server configuration.", 503);
  }
}
