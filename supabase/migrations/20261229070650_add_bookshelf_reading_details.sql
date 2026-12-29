alter table public.bookshelf_books
  add column started_on date,
  add column finished_on date,
  add column rating numeric check (rating between 0 and 5 and mod(rating, 0.5) = 0),
  add column review text,
  add column favorite_quotes text[] not null default '{}'
    check (array_ndims(favorite_quotes) <= 1 and array_position(favorite_quotes, null) is null),
  add constraint bookshelf_reading_dates check (started_on <= finished_on),
  add constraint bookshelf_finished_progress check (finished_on is null or progress is not distinct from 100);

grant update (started_on, finished_on, rating, review, favorite_quotes)
on public.bookshelf_books to authenticated;

alter policy "Only bookshelf admins can update reading progress" on public.bookshelf_books
  rename to "Only bookshelf admins can update reading details";
