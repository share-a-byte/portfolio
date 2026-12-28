import Image from "next/image";
import { useState } from "react";

export default function BookCover({ book }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="relative flex h-full items-center justify-center overflow-hidden bg-indigo-950 p-2 text-center font-serif text-sm text-indigo-100">
      <span className="line-clamp-5 break-words">{book.title}</span>
      {book.cover && !failed && (
        <Image
          alt=""
          unoptimized
          width={200}
          height={300}
          className="absolute inset-0 h-full w-full object-cover"
          src={`https://covers.openlibrary.org/b/id/${book.cover}-M.jpg?default=false`}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
