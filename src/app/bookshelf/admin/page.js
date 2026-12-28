import ShelfEditor from "./shelf-editor";

export const metadata = {
  title: "Manage my bookshelf",
  robots: { index: false, follow: false },
};

export default function BookshelfAdmin() {
  return (
    <main className="subpage px-5">
      <div className="mx-auto max-w-xl">
        <a className="back-link" href="/#bookshelf">
          ← View public shelf
        </a>
        <h1 className="display mb-8">My <em>bookshelf</em></h1>
        <ShelfEditor />
      </div>
    </main>
  );
}
