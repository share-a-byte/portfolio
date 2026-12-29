alter table public.bookshelf_books
  add column progress smallint check (progress between 0 and 100);

comment on column public.bookshelf_books.progress is
  'Percent read. NULL is untracked, 0–99 is currently reading, 100 is finished.';

grant update (progress) on public.bookshelf_books to authenticated;

create policy "Only bookshelf admins can update reading progress"
on public.bookshelf_books for update to authenticated
using (exists (select 1 from public.bookshelf_admins where user_id = (select auth.uid())))
with check (exists (select 1 from public.bookshelf_admins where user_id = (select auth.uid())));
